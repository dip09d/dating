"use client";
import useForm from "@/hoocks/useForm";
import { callApi } from "@/utils/callApi";
import { useToast } from "@/context/toastContext/toastContext";
import React, { useState } from "react";
import showAlertMessage from "@/utils/showAlertMessage";

const RegisterForm = () => {
  const { showToast } = useToast();

  const {
    formData,
    handleChange,
    checkRequiredValidation,
    errors,
    setErrors,
    resetForm
  } = useForm({
    name: "",
    gender: "",
    dob: "",
    email: "",
    password: "",
  });

  const [isRegistering, setIsRegistering] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    const isValidated = checkRequiredValidation([
      "name",
      "gender",
      "dob",
      "email",
      "password",
    ]);

    if (!isValidated) return;

    setIsRegistering(true);

    try {
      const res = await callApi({
        api: "/signup",
        method: "POST",
        data: formData,
      });


      if (res && res.status === 1) {
        showAlertMessage({message: 'A verification link has been sent to your email. Please check your email to verify your account.', onOkClick: () => { resetForm();}})
      } else {
        if(res?.errors?.[0]?.id == "email") {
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
      setIsRegistering(false);
    }
  };

  return (
    <form onSubmit={handleRegister}>
      <div className="form-floating mb-4">
        <input
          id="name"
          type="text"
          name="name"
          className={`form-control ${errors?.name ? "is-invalid" : ""}`}
          placeholder="Name"
          onChange={handleChange}
          value={formData.name}
        />
        <label htmlFor="name">Name</label>
        {errors?.name && (
          <div className="invalid-feedback d-block">{errors.name}</div>
        )}
      </div>

      <div className="row">
        <div className="col-lg-6 col-12">
          <div className="form-floating mb-4">
            <select
              name="gender"
              className={`form-select ${errors?.gender ? "is-invalid" : ""}`}
              onChange={handleChange}
              defaultValue=""
            >
              <option value="" disabled>
                Gender
              </option>
              <option value="M">I am a Man</option>
              <option value="F">I am a Woman</option>
            </select>
            <label htmlFor="gender">Gender</label>
            {errors?.gender && (
              <div className="invalid-feedback d-block">{errors.gender}</div>
            )}
          </div>
        </div>

        <div className="col-lg-6 col-12">
          <div className="form-floating mb-4">
            <input
              id="dob"
              type="date"
              name="dob"
              className={`form-control ${errors?.dob ? "is-invalid" : ""}`}
              onChange={handleChange}
              value={formData.dob}
              max={new Date().toISOString().split("T")[0]}
            />
            <label htmlFor="dob">Birthday</label>
            {errors?.dob && (
              <div className="invalid-feedback d-block">{errors.dob}</div>
            )}
          </div>
        </div>
      </div>

      <div className="form-floating mb-4">
        <input
          id="email"
          type="email"
          name="email"
          className={`form-control ${errors?.email ? "is-invalid" : ""}`}
          placeholder="Email"
          onChange={handleChange}
          value={formData.email}
        />
        <label htmlFor="email">Email</label>
        {errors?.email && (
          <div className="invalid-feedback d-block">{errors.email}</div>
        )}
      </div>

      <div className="form-floating mb-4">
        <input
          id="password"
          type="password"
          name="password"
          className={`form-control ${errors?.password ? "is-invalid" : ""}`}
          placeholder="Password"
          onChange={handleChange}
          value={formData.password}
        />
        <label htmlFor="password">Password</label>
        {errors?.password && (
          <div className="invalid-feedback d-block">{errors.password}</div>
        )}
      </div>

      <h6 className="mb-3">
        By clicking "register" below, I agree to the{" "}
        <a href="/term-and-conditions" target="_blank" rel="noopener noreferrer">
          Terms and conditions
        </a>{" "}
        and{" "}
        <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
          Privacy policy
        </a>
        .
      </h6>

      <div className="d-grid">
        <button type="submit" className="btn btn-primary" disabled={isRegistering}>
          {isRegistering ? "Registering..." : "Register"}
        </button>
      </div>
    </form>
  );
};

export default RegisterForm;
