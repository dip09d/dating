import LoginForm from '@/components/auth/LoginForm'
import React from 'react'

const page = () => {
    return (
        <section className="banner login intro-banner">
            <div className="container">
                <div className="row justify-content-end align-items-center">

                    <aside className="col-lg-6 col-md-8 col-12">
                        <h1 className="banner_caption white-text">
                            Choose Your Soul Mate
                            <br />
                            From 100,000+ Lonely Hearts
                        </h1>
                    </aside>

                    <aside className="col-lg-6 col-md-8 col-12">
                        <div className="registration">
                            <div>
                                <h3 className="mb-4">Members Login</h3>

                                <LoginForm />
                            </div>
                        </div>
                    </aside>

                </div>
            </div>

            <div
                className="background-image-container dark"
                style={{
                    backgroundImage: 'url("/assets/images/banner.d182713a6da257a7efd2.jpg")',
                }}
            ></div>

            <div
                className="background-image-container light"
                style={{
                    backgroundImage: 'url("/assets/images/light-banner.53a822a0b258803b4a9b.jpg")',
                }}
            ></div>
        </section>
    )
}

export default page
