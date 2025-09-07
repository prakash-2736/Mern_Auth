import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const backendurl = import.meta.env.VITE_BACKEND_URL;
  const [isLoggedin, setIsLoggedin] = useState(false);
  const [userData, setUserData] = useState(null);

  const getUserData = async () => {
    try {
      const { data } = await axios.get(`${backendurl}/api/user/data`, {
        withCredentials: true,
      });

      if (data?.success) {
        setUserData(data?.userData);
        setIsLoggedin(true);
      } else {
        toast.error(data?.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  const getAuthStatus = async () => {
    try {
      const { data } = await axios.get(`${backendurl}/api/auth/is-auth`, {
        withCredentials: true,
      });

      if (data?.success) {
        setIsLoggedin(true);
        getUserData();
        setUserData(data?.userData);
      } else {
        setIsLoggedin(false);
        setUserData(null);
      }
    } catch (error) {}
  };
  useEffect(() => {
    getAuthStatus();
  }, []);
  const value = {
    backendurl,
    isLoggedin,
    setIsLoggedin,
    userData,
    setUserData,
    getUserData,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
