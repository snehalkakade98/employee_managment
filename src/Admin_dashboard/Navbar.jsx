import React,{useState,useEffect} from "react";
import { useLocation } from "react-router-dom";
import { IMAGE_BASE_URL } from "../api/axiosInstance"; // image base url correct path


const Navbar = ({ toggleSidebar }) => {

  // login name show
 const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // login name show


   const location = useLocation();

 

  const pathParts = location.pathname.split("/").filter(Boolean);
  const pageName = pathParts[1] || "Dashboard";

  const heading = pageName
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  
  return (
    <div className="bg-white shadow-md px-4 py-3 flex justify-between items-center navbar">
      <div className="flex items-center gap-4">
        {/* ✅ Toggle Button only for Mobile */}
        {/* <button
          onClick={toggleSidebar}
          className="text-gray-700 focus:outline-none block md:hidden border-0"
        > */}
        <button
          onClick={toggleSidebar}
          className="text-gray-700 focus:outline-none block  border-0"
        >
          <div className="space-y-1">
            <div className="w-6 h-0.5 bg-black"></div>
            <div className="w-6 h-0.5 bg-black"></div>
            <div className="w-6 h-0.5 bg-black"></div>
          </div>
        </button>

        <h1 className="text-xl font-bold text-gray-700">{heading}      </h1>
      </div>

      {/* <input
        type="text"
        placeholder="Search"
        className="border px-3 py-1 rounded-md"
      /> */}
      <div>

        <img
    src={
      user?.profile
        ? `${IMAGE_BASE_URL}/${user.profile}`
        : "https://ui-avatars.com/api/?name=" + user?.name
    }
    alt="profile"
    className="w-10 h-10 rounded-full object-cover border-2 border-slate-600 shadow-md"
  />
        {/* <h1 className="text-xl font-bold text-gray-700">{user?.role === "HR" ? "HR" : "Employee"}
 :  {user?.name}      </h1>  */}
      </div>
    </div>
  );
};

export default Navbar;
