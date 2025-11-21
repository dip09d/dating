"use client";
import Image from "next/image";

export default function FactsSection({ counts }) {
  return (
    <section className="sec facts">
      <div className="container">
        <h2 className="title divider-2">It all starts with a date</h2>

        <h4 style={{ lineHeight: "2rem" }}>
          You find us, finally, and you are already in love. More than
          5,000,000 around the world already shared the same experience and
          uses our system. Joining us today just got easier!
        </h4>

        <div className="row">

          {/* Total Members */}
          <article className="col m3 s12">
            <div className="counter text-center">

              <Image
                src="/assets/images/members.ea5cfa4f4ef30a6b68af.png"
                alt="Total Members"
                width={100}
                height={100}
              />

              <h2>{counts.total_members}</h2>
              <p>Total Members</p>
            </div>
          </article>

          {/* Online Members */}
          <article className="col m3 s12">
            <div className="counter text-center">

              <Image
                src="/assets/images/facts-2.png"
                alt="Online Members"
                width={100}
                height={100}
              />

              <h2>{counts.online_members}</h2>
              <p>Online Members</p>
            </div>
          </article>

             <article className="col m3 s12">
            <div className="counter text-center">

              <Image
                src="/assets/images/male.png"
                alt="Male Members"
                width={100}
                height={100}
              />

              <h2>{counts.male_members}</h2>
              <p>Male Members</p>
            </div>
          </article>
                <article className="col m3 s12">
            <div className="counter text-center">

              <Image
                src="/assets/images/female.png"
                alt="Female Members"
                width={100}
                height={100}
              />

              <h2>{counts.female_members}</h2>
              <p>Female Members</p>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}
