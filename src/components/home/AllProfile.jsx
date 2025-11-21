"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const AllProfile = ({ allProfile }) => {
    const all = allProfile[0]?.users_all || [];
    const boys = allProfile[1]?.users_boys || [];
    const girls = allProfile[2]?.users_girls || [];
    const recent = allProfile[3]?.users_recent || [];

    // Convert API users to UI format
    const formatUsers = (arr) =>
        arr.map((u) => ({
            img: u.profile_pic,
            name: u.name,
            age: u.age || "NA",
            country: u.countryLive || "Unknown",
            city: u.stateLive || "Unknown",
        }));

    // Dynamic profile groups
    const profiles = {
        all: formatUsers(all),
        girls: formatUsers(girls),
        boys: formatUsers(boys),
        recent: formatUsers(recent),
    };

    const [tab, setTab] = useState("all");

    return (
        <section className="sec profiles">
            <div className="container">
                <h2 className="title text-center divider-2">Profiles</h2>

                {/* Tabs */}
                <ul className="nav nav-underline justify-center mb-4">
                    {["all", "girls", "boys", "recent"].map((t) => (
                        <li className="nav-item" key={t}>
                            <button
                                className={`nav-link ${tab === t ? "active" : ""}`}
                                onClick={() => setTab(t)}
                            >
                                {t === "girls"
                                    ? "Females"
                                    : t === "boys"
                                        ? "Males"
                                        : t === "recent"
                                            ? "Last added"
                                            : "All"}
                            </button>
                        </li>
                    ))}
                </ul>

                {/* Profiles Grid */}
                <div className="row row-cols-xl-5 gx-3 allUser">
                    {profiles[tab]?.map((p, i) => (
                        <article className="col-lg-3 col-md-4 col-sm-6 col-6" key={i}>
                            <div className="card card-profile">
                                <div className="card-image">
                                    <Link href="/login">
                                        <Image
                                            src={p.img}
                                            alt={p.name}
                                            width={300}
                                            height={300}
                                            className="card-img-top"
                                        />
                                    </Link>
                                </div>

                                <div className="card-body">
                                    <h5>
                                        <Link href="/login">
                                            {p.name}, {p.age}
                                        </Link>
                                    </h5>
                                    <p className="text-ellipsis-1">
                                        {p.country}, {p.city}
                                    </p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AllProfile;
