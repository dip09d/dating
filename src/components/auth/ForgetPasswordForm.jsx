"use client";
import useForm from '@/hoocks/useForm'
import React, { useState } from 'react'
import { callApi } from '@/utils/callApi';
import { useToast } from '@/context/toastContext/toastContext';
import showAlertMessage from '@/utils/showAlertMessage';
import Link from 'next/link';

const ForgetPasswordForm = () => {
    const { showToast } = useToast();
    const { formData, setFormData, handleChange, checkRequiredValidation, errors, resetForm } = useForm();
    const [isSending, setIsSending] = useState(false);

    const handleSendVerificationLink = async (e) => {
        e.preventDefault();
        const isValidated = checkRequiredValidation(["email"])
        if (!isValidated) return;
        setIsSending(true);
        try {
            const res = await callApi({
                api: '/forgot_password',
                method: "POST",
                data: formData
            })
            if (res && res?.status == 1) {
                showAlertMessage({ message: 'A verification link has been sent to your email. Please check your email to verify your account.', onOkClick: () => { resetForm(); } })
            } else {
                showToast(res?.error || res?.message || "Something went wrong", false);
            }
        } catch (error) {
            showToast(error?.message || "Something went wrong");
        } finally {
            setIsSending(false);
        }
    }
    return (
        <form onSubmit={handleSendVerificationLink}>
            <div className="form-floating mb-4">
                <input
                    name="email"
                    id="email"
                    type="email"
                    placeholder="Email"
                    className={`form-control ${errors?.email ? "is-invalid" : ""}`}
                    value={formData?.email}
                    onChange={handleChange}
                />
                <label htmlFor="email">Email</label>
                {errors?.email && (
                    <div className="invalid-feedback d-block">
                        {errors.email}
                    </div>
                )}
            </div>

            <div className="d-grid">
                <button type="submit" className="btn btn-primary mb-3" disabled={isSending}>
                    {isSending ? "Sending..." : "Send Verification Link"}
                </button>
            </div>

            <p>
                Not a member? <Link href="/register">Join Free Now!</Link>
            </p>
        </form>

    )
}

export default ForgetPasswordForm
