import Image from "next/image";
import Link from "next/link";
import React from "react";

const TopProfile = ({ topProfile }) => {
  return (
    <section className="sec profiles">
      <div className="balloon"></div>

      <div className="container">
        <h2 className="title text-center divider-2">Profiles</h2>

        <div className="allUser row row-cols-xl-5 gx-3">
          {topProfile.map((p, index) => (
            <article
              key={index}
              className="col-lg-3 col-md-4 col-sm-6 col-6"
            >
              <div className="card card-profile">
                <div className="card-image">
                  <Link href="/login">
                    <Image
                      src={p.profile_pic}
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
                      {p.name} , {p.age}
                    </Link>
                  </h5>

                  <p className="text-ellipsis-1">
                    {p.countryLive} , {p.stateLive}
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

export default TopProfile;
