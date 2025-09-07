import React, { useContext, useRef, useState } from "react";
import { assets } from "../assets/assets.js";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/appContext.jsx";
import { toast } from "react-toastify";
import axios from "axios";
const ResetPass = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);

  const { backendurl } = useContext(AppContext);
  axios.defaults.withCredentials = true;

  // otp input handling logic
  const handleOtpChange = (e) => {
    setOtp(e.target.value);
  };

  const inputRefs = useRef([]);
  const handleInput = (e, index) => {
    const value = e.target.value;
    if (value.length === 1 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    const value = e.target.value;
    if (e.key === "Backspace" && value.length === 0 && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").slice(0, 6).split("");
    pasteData.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
    if (pasteData.length < 6) {
      inputRefs.current[pasteData.length].focus();
    } else {
      inputRefs.current[5].focus();
    }
  };

  const onSubmitEmail = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        `${backendurl}/api/auth/send-reset-otp`,
        { email },
        { withCredentials: true }
      );
      if (data?.success) {
        toast.success(data?.message);
        setIsEmailSent(true);
      } else {
        toast.error(data?.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  const onSubmitOtp = async (e) => {
    e.preventDefault();
    try {
      const otpArray = inputRefs.current.map((input) => input.value);
      const otp = otpArray.join("");
      if (otp.length < 6) {
        toast.error("Please enter the complete 6-digit OTP");
        return;
      }

      setOtp(otp);
      setIsOtpSubmitted(true);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  const onSubmitNewPassword = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        `${backendurl}/api/auth/reset-password`,
        { email, otp, newPassword },
        { withCredentials: true }
      );
      if (data?.success) {
        toast.success(data?.message);
        navigate("/login");
      } else {
        toast.error(data?.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };  

  return (
    <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400">
      <img
        onClick={() => navigate("/")}
        src={assets.logo}
        alt=""
        className="absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer"
      />
      {/* {enter email id} */}
      {!isEmailSent && (
        <form
          onSubmit={onSubmitEmail}
          className="bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm"
        >
          <h1 className="text-white text-2xl font-semibold text-center mb-4">
            Reset Password
          </h1>
          <p className=" text-center mb-4 font-medium text-indigo-300">
            Enter your registered email id to receive the password reset link.
          </p>

          <div className="flex items-center gap-3 mb-5 w-full px-5 py-2.5 rounded-full bg-[#333A5C]">
            <img src={assets.mail_icon} alt="" />
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="bg-transparent outline-none text-gray-100"
              type="email"
              placeholder="Email id"
              required
            />
          </div>

          <button className="w-full py-2.5 rounded-full font-medium bg-gradient-to-r from-indigo-500 to-indigo-800 text-white">
            Submit
          </button>
        </form>
      )}

      {/* otp input form  */}

      {!isOtpSubmitted && isEmailSent && (
        <form
          onSubmit={onSubmitOtp}
          className="bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm"
        >
          <h1 className="text-white text-2xl font-semibold text-center mb-4">
            Reset Password OTP
          </h1>
          <p className=" text-center mb-4 font-medium text-indigo-300">
            Enter the 6-digit code sent to your email id.
          </p>

          <div className="flex justify-between mb-8">
            {Array(6)
              .fill(0)
              .map((_, index) => {
                return (
                  <input
                    className="w-12 h-12 bg-[#333A5C] text-white text-center text-xl rounded-md"
                    type="text"
                    maxLength={1}
                    key={index}
                    required
                    ref={(e) => (inputRefs.current[index] = e)}
                    onInput={(e) => handleInput(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                  />
                );
              })}
          </div>
          <button className="w-full py-2.5 rounded-full font-medium bg-gradient-to-r from-indigo-500 to-indigo-800 text-white">
            Verify Email
          </button>
        </form>
      )}

      {/* enter new password  */}

      {isOtpSubmitted && isEmailSent && (
        <form onSubmit={onSubmitNewPassword} className="bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm">
          <h1 className="text-white text-2xl font-semibold text-center mb-4">
            Set New Password
          </h1>
          <p className=" text-center mb-4 font-medium text-indigo-300">
            Enter your new password.
          </p>

          <div className="flex items-center gap-3 mb-5 w-full px-5 py-2.5 rounded-full bg-[#333A5C]">
            <img src={assets.lock_icon} alt="" />
            <input
              onChange={(e) => setNewPassword(e.target.value)}
              value={newPassword}
              className="bg-transparent outline-none text-gray-100"
              type="password"
              placeholder="New Password"
              required
            />
          </div>

          <button className="w-full py-2.5 rounded-full font-medium bg-gradient-to-r from-indigo-500 to-indigo-800 text-white">
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default ResetPass;
