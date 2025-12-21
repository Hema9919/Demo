
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import SideBar from "./SideBar";
import NavNotification from "./NavNotification";
import SideBarHR from "../HR System/components/SideBarHR";

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  // التحقق إذا كان المستخدم في صفحة HR
  const hideOnPages = ["/employeeshr", "/deductionsadditionshr","/salarypaymentshr","/weeklyreporthr","/attendancedeparturhr"];
  const isHRPage = hideOnPages.some(path => location.pathname.startsWith(path));

  return (
    <>
      {isHRPage ? (
        <SideBarHR isOpen={sidebarOpen} onClose={closeSidebar} />
      ) : (
        <SideBar isOpen={sidebarOpen} onClose={closeSidebar} />
      )}
      <NavNotification toggleSidebar={toggleSidebar} />
      <main>
        {children}
      </main>
    </>
  );
};

export default Layout;
// import { useState, useEffect } from "react";
// import { useLocation } from "react-router-dom";
// import SideBar from "./SideBar";
// import NavNotification from "./NavNotification";
// import SideBarHR from "../HR System/components/SideBarHR";

// const Layout = ({ children }) => {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const location = useLocation();

//   const toggleSidebar = () => {
//     setSidebarOpen(!sidebarOpen);
//   };

//   const closeSidebar = () => {
//     setSidebarOpen(false);
//   };

//   // التحقق إذا كان المستخدم في صفحة /employeeshr
//     const hideOnPages = ["/employeeshr","/deductionsadditionshr"];
//   const isHRPage = hideOnPages.pathname.includes(location.pathname);

//   return (
        
//     <>
//       {isHRPage ? (
//         <SideBarHR isOpen={sidebarOpen} onClose={closeSidebar} />
//       ) : (
//         <SideBar isOpen={sidebarOpen} onClose={closeSidebar} />
//       )}
//       <NavNotification toggleSidebar={toggleSidebar} />
//       <main>
//         {children}
//       </main>
//     </>
//   );
// };

// export default Layout;