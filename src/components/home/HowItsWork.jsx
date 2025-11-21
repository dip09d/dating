import React from 'react'
import Image from "next/image";
import Link from "next/link";


const HowItsWork = () => {
    return (

        <section className="sec works">
            <div className="container">
                <div className="section-headline text-center">
                    <h4 className="subtitle">How does it work ?</h4>
                    <h2 className="title divider-2">Step To Find Your Soulmate</h2>
                </div>

                <div className="row">

                    {/* Step 1 */}
                    <aside className="col-md-4 col-sm-6 col-12">
                        <div className="widget text-center">
                            <Image
                                src="/assets/images/001.png"
                                 alt="Create profile"
                                width={84}
                                height={84}
                            />
                            <h4 className="divider-3">Create a Profile</h4>
                            <p>
                                Create a personalized profile, add photos and describe your ideal partner
                            </p>
                        </div>
                    </aside>

                    {/* Step 2 */}
                    <aside className="col-md-4 col-sm-6 col-12">
                        <div className="widget text-center">
                            <Image
                                src="/assets/images/002.png"
                                alt="Find match"
                                width={84}
                                height={84}
                            />
                            <h4 className="divider-3">Find your match</h4>
                            <p>
                                Find members based on location, special interests and lifestyle preferences
                            </p>
                        </div>
                    </aside>

                    {/* Step 3 */}
                    <aside className="col-md-4 col-sm-6 col-12">
                        <div className="widget text-center">
                            <Image
                                src="/assets/images/003.png"
                                alt="Start communication"
                                width={84}
                                height={84}
                            />
                            <h4 className="divider-3">Communicate & Connect</h4>
                            <p>
                                Chat, share interests and build connections with your best match
                            </p>
                        </div>
                    </aside>

                </div>
                <div className="text-center">
                    <Link href="/login" className="btn btn-primary">
                        Find your match
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default HowItsWork