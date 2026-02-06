import React, { useState,useEffect } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { Routes, Route, Outlet } from 'react-router-dom';


const Main = () => {

useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) navigate("/");
}, []);





  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
  if (window.innerWidth >= 768) {
    setIsSidebarOpen(true); // desktop default open
  }
}, []);

  return (
   <div className="flex h-screen overflow-hidden relative">
  {/* ✅ Overlay - Only for mobile */}
  {isSidebarOpen && (
<div
  className="fixed inset-0 bg-black/30 z-10 md:hidden"
  onClick={() => setIsSidebarOpen(false)}
></div>
  )}

  {/* ✅ Sidebar */}
  {/* <div
    className={`fixed z-20 inset-y-0 left-0 w-64 transform  text-black transition-transform duration-300 ease-in-out 
      ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
      md:translate-x-0 md:relative md:z-auto`}
  > */}


  {/* <div
  className={`fixed z-20 inset-y-0 left-0 w-64 transform transition-transform duration-300 ease-in-out
    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
    md:relative md:z-auto`}
> */}
<div
  className={`fixed top-0 left-0 h-full w-64 bg-[#0f172a] transition-transform duration-300 ease-in-out z-40
  ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
>
  <Sidebar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
</div>


    {/* <Sidebar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}/>
  </div> */}

  {/* ✅ Main content */}
  {/* <div className="flex-1 flex flex-col w-full overflow-y-auto bg-gray-50 z-0">
    <Navbar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
   <Outlet/> */}


   <div
  className={`flex-1 flex flex-col w-full overflow-y-auto bg-gray-50 transition-all duration-300
  ${isSidebarOpen ? 'md:ml-64' : 'ml-0'}`}
>
 <Navbar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
   <Outlet/>
  </div>
</div>

  );
};

export default Main;
