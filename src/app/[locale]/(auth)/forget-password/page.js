import ForgetPasswordForm from '@/components/auth/ForgetPasswordForm'
import React from 'react'

const page = () => {
    return (
        <>
        <section className="banner home intro-banner">
            <div className="container">
                <div className="row valign">
                    <aside className="col-12 col-lg-7 hide-under-768px" data-valign-overlay="middle">
                        <h1 className="banner_caption white-text">
                            Choose Your Soul Mate<br />
                            From 100,000+ Lonely Hearts
                        </h1>
                    </aside>

                    <aside className="col-12 col-lg-5">
                        <div className="registration">
                            <div>
                                <h3>Forgot Password</h3>
                                <ForgetPasswordForm />
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            <div
                className="background-image-container dark"
                style={{ backgroundImage: 'url("/assets/images/banner.d182713a6da257a7efd2.jpg")' }}
            ></div>

            <div
                className="background-image-container light"
                style={{ backgroundImage: 'url("/assets/images/light-banner.53a822a0b258803b4a9b.jpg")' }}
            ></div>
        </section>
        </>
        
    )
}

export default page
