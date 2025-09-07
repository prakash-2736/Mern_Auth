import React, { useContext } from "react";
import { assets } from "../assets/assets.js";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/appContext.jsx";
import axios from "axios";
import { toast } from "react-toastify";
const NavBar = () => {
  const navigate = useNavigate();
  const { userData, backendurl, setUserData, setIsLoggedin } =
    useContext(AppContext);

  const sendVerificationOtp = async () => {
    axios.defaults.withCredentials = true;
    try {
      const { data } = await axios.post(
        `${backendurl}/api/auth/send-verify-otp`,
        {
          email: userData.email,
        }
      );
      if (data?.success) {
        navigate("/email-verify");
        toast.success("Verification OTP sent successfully");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };
  const logout = async () => {
    try {
      axios.defaults.withCredentials = true;

      const { data } = await axios.post(`${backendurl}/api/auth/logout`, {
        withCredentials: true,
      });
      if (data?.success) {
        setUserData(null);
        setIsLoggedin(false);
        navigate("/");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <div className="flex justify-between items-center p-4 w-full sm:p-6 sm:px-24 absolute top-0">
      <img src={assets.logo} alt="Logo" className="w-28 sm:w-32" />

      {userData ? (
        <div
          className="flex items-center justify-center w-10 h-10 rounded-full bg-black text-lg text-white font-semibold cursor-pointer relative group"
          title={userData.name}
        >
          {userData.name[0].toUpperCase()}
          <div className="absolute hidden group-hover:block top-0 right-0 z-10 w-28 text-black rounded mt-1 pt-10">
            <ul className="list-none bg-gray-100 shadow-lg rounded m-0 p-2 text-sm">
              {!userData.isAccountVerified && (
                <li onClick={sendVerificationOtp} className="py-1 px-2 hover:bg-gray-200">Verify Email</li>
              )}
              <li onClick={logout} className="py-1 px-2 hover:bg-gray-200">
                Logout
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <button
          onClick={() => navigate("/login")}
          className="flex items-center text-gray-800 px-6 py-2 rounded-full border border-gray-500 hover:bg-gray-100 transition-all"
        >
          Login <img src={assets.arrow_icon} alt="" />
        </button>
      )}
    </div>
  );
};

export default NavBar;
