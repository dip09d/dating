
"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
    return (
        <header
            id="header-container"
            className="fullwidth transparent-header unsticky"
            style={{ position: "fixed" }}
        >
            <div id="header">
                <div className="container d-flex justify-content-between align-items-center">

                    <div className="start-side d-flex align-items-center">
                        <div id="logo">
                            <a href="/">
                                <Image
                                    src="/assets/images/logolight.eb152ca92c59d5fce925.png"
                                    alt="Eroflirts Logo"
                                    className="logo-light"
                                    width={160}
                                    height={48}
                                />
                                <Image
                                    src="/assets/images/logodark.3a46a04bb879b87d73ef.png"
                                    alt="Eroflirts Logo"
                                    className="logo-dark"
                                    width={160}
                                    height={48}
                                />
                            </a>
                        </div>
                    </div>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="end-side d-flex align-items-center">

                        <nav id="navigation" className="me-3">
                            <ul id="responsive" className="d-flex align-items-center m-0 p-0 list-unstyled">
                                <li className="d-none d-lg-block me-3">
                                    <Link href="/login" className="d-flex align-items-center gap-1">
                                        Login
                                    </Link>
                                </li>
                                <li className="d-none d-lg-block">
                                    <Link href="/register" className="d-flex align-items-center gap-1">
                                        Register
                                    </Link>
                                </li>
                            </ul>
                        </nav>

                        <div className="header-widget me-3">
                            <div className="dropdown language">
                                <button
                                    className="dropdown-toggle btn btn-link p-0"
                                    id="dropdownMenuLanguage"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    <Image
                                        src="/assets/images/gb.0e0a48b972ab9cda0fa7f35118c4284a.svg"
                                        alt="English"
                                        width={28}
                                        height={20}
                                    />
                                </button>
                                <div className="dropdown-menu dropdown-menu-end">
                                    <button className="dropdown-item">
                                        <Image src="/assets/images/gb.0e0a48b972ab9cda0fa7f35118c4284a.svg" alt="English" width={28} height={20} />
                                    </button>
                                    <button className="dropdown-item">
                                        <Image src="/assets/images/ae.16adecda70c38725f66d3b9fff0228d3.svg" alt="Arabic" width={28} height={20} />
                                    </button>
                                    <button className="dropdown-item">
                                        <Image src="/assets/images/se.6df3fc6dd467c71be01ca6acb3da0fe8.svg" alt="Swedish" width={28} height={20} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="header-widget me-2">
                            <div className="dropdown">
                                <button
                                    className="btn btn-link nav-link dropdown-toggle"
                                    id="themeToggle"
                                    data-bs-toggle="dropdown"
                                >
                                    Theme
                                </button>
                                <ul className="dropdown-menu dropdown-menu-end">
                                    <li><button className="dropdown-item active">Light</button></li>
                                    <li><button className="dropdown-item">Dark</button></li>
                                    <li><button className="dropdown-item">System</button></li>
                                </ul>
                            </div>
                        </div>

                        <button className="btn btn-link d-lg-none fs-4 p-0">
                            <i className="bi bi-three-dots-vertical"></i>
                        </button>

                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;

