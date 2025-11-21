"use client";
import useForm from '@/hoocks/useForm'
import React, { useState } from 'react'
import Link from 'next/link';
import { callApi } from '@/utils/callApi';
import { useToast } from '@/context/toastContext/toastContext';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/authContext/authContext';

const LoginForm = () => {
    const router = useRouter();
    const { setUser } = useAuth();
    const { showToast } = useToast();
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const {
        formData,
        handleChange,
        checkRequiredValidation,
        errors,
        setErrors
    } = useForm({ email: "", password: "" });

    const handleLogin = async (e) => {
        e.preventDefault();

        const isValidated = checkRequiredValidation(["email", "password"]);
        if (!isValidated) return;
        setIsLoggingIn(true);

        try {
            const res = await callApi({
                api: '/check_login',
                method: "POST",
                data: formData
            });

            if (res && res?.status == 1) {
                Cookies.set('authToken', res?.member_token, { expires: 7 });
                Cookies.set('user', res.data, { expires: 7 });
                setUser(res.data);
                localStorage.setItem('authToken', res?.member_token);
                router.push("/dashboard");
            } else {
                if (res?.errors?.[0]?.id == "email") {
                    setErrors(prev => {
                        return {
                            ...prev,
                            email: res?.errors?.[0]?.message
                        }
                    })
                } else {
                    showToast(res?.message || "Something went wrong", false);
                }
            }

        } catch (error) {
            showToast(error?.message || "Something went wrong", false);
        } finally {
            setIsLoggingIn(false);
        }
    };

    return (
        <form onSubmit={handleLogin}>

            <div className="form-floating mb-4">
                <input
                    id="email"
                    name="email"
                    type="email"
                    className={`form-control ${errors?.email ? "is-invalid" : ""}`}
                    placeholder="Email"
                    onChange={handleChange}
                    value={formData?.email}
                />
                <label htmlFor="email">Email</label>

                {errors?.email && (
                    <div className="invalid-feedback d-block">
                        {errors.email}
                    </div>
                )}
            </div>

            <div className="form-floating mb-4">
                <input
                    id="password"
                    name="password"
                    type="password"
                    className={`form-control ${errors?.password ? "is-invalid" : ""}`}
                    placeholder="Password"
                    onChange={handleChange}
                    value={formData?.password}
                />
                <label htmlFor="password">Password</label>

                {errors?.password && (
                    <div className="invalid-feedback d-block">
                        {errors.password}
                    </div>
                )}
            </div>

            <p>
                <Link href="/forget-password">Forgot Password</Link>
            </p>

            <button type="submit" className="btn btn-primary btn-block mb-3" disabled={isLoggingIn}>
                {isLoggingIn ? "Logging in" : "Login"}
            </button>

            <p>
                Not a member? <Link href="/register">Join Free Now!</Link>
            </p>
        </form>
    );
};

export default LoginForm;
