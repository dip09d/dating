"use client";

import Image from "next/image";

export default function SuccessStories({ successStories }) {
  return (
    <section className="sec">
      <div className="container-fluid">
        <h2 className="title text-center divider-2">Successful Love Stories</h2>

        <div className="owl-carousel owl-theme owl-carousel-story owl-loaded owl-drag">
          <div className="owl-stage-outer">
            <div
              className="owl-stage"
              style={{
                transform: "translate3d(0px, 0px, 0px)",
                transition: "0.25s",
                width: "2339px",
              }}
            >

              {successStories?.map((story, index) => (
                <div
                  key={story.id || index}
                  className="owl-item active"
                  style={{ width: "447.75px", marginRight: "20px" }}
                >
                  <div className="item">
                    <div className="card border-0">

                      {/* IMAGE */}
                      <div className="card-image">
                        <Image
                          src={story.picture}
                          alt={story.couple_name}
                          width={500}
                          height={350}
                        />
                      </div>

                      {/* TEXT */}
                      <div className="card-body">
                        <h4 className="card-title">{story.couple_name}</h4>
                        <p>{story.story}</p>
                      </div>

                    </div>
                  </div>
                </div>
              ))}


            </div>
          </div>

          <div className="owl-nav">
            <button
              type="button"
              role="presentation"
              className="owl-prev disabled"
            >
              <span aria-label="Previous">‹</span>
            </button>

            <button
              type="button"
              role="presentation"
              className="owl-next"
            >
              <span aria-label="Next">›</span>
            </button>
          </div>

          <div className="owl-dots disabled"></div>
        </div>
      </div>
    </section>
  );
}
