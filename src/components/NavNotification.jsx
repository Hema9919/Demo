// import "./css/NavNotification.css";
// import {
//   NavbarIcon,
//   BellIcon,
//   ChatIcon,
//   UserIcon,
//   LogoutIcon,
// } from "./icons/icons";
// import { NavLink } from "react-router-dom";
// import { useNavigate } from "react-router-dom";
// import { useState } from "react";

// const NavNotification = () => {

//   // logout
//   const navigate = useNavigate();
//   const logout = async () => {
//     const token = localStorage.getItem("token");

//     try {
//       await fetch("https://backendthree.mansourpack.com/api/logut", {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//       });
//     } catch (error) {
//       console.error("Logout API error:", error);
//     } finally {
//       // حتى لو الـ API فشل نمسح التوكن محليًا
//       localStorage.removeItem("token");
//       navigate("/");
//     }
//   };

//   return (
//     <div>
//       <div className="Gside nav_not">
//         <div className="squer">
//           <button className="buttonnavbar">
//             <NavbarIcon />
//           </button>
//         </div>
//         <div className="buttons">
//           <NavLink to="/notefication">
//             <button>
//               <BellIcon />
//             </button>
//           </NavLink>

//           {/* <button>
//             <ChatIcon />
//           </button> */}
//           <button>
//             <UserIcon />
//             ادمن
//           </button>
//           <button onClick={logout}>
//             <LogoutIcon />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };
// export default NavNotification;


import "./css/NavNotification.css";
import {
  NavbarIcon,
  BellIcon,
  ChatIcon,
  UserIcon,
  LogoutIcon,
} from "./icons/icons";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const NavNotification = ({ toggleSidebar }) => {
  // logout
  const navigate = useNavigate();
  const logout = async () => {
    const token = localStorage.getItem("token");

    try {
      await fetch("https://backendthree.mansourpack.com/api/logut", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      // حتى لو الـ API فشل نمسح التوكن محليًا
      localStorage.removeItem("token");
      navigate("/");
    }
  };

  return (
    <div>
      <div className="Gside nav_not">
        <div className="squer">
          <button 
            className="buttonnavbar" 
            onClick={toggleSidebar}
          >
            <NavbarIcon />
          </button>
        </div>
        <div className="buttons">
          <NavLink to="/notefication">
            <button>
              <BellIcon />
            </button>
          </NavLink>

          <button>
            <UserIcon />
            ادمن
          </button>
          <button onClick={logout}>
            <LogoutIcon />
          </button>
        </div>
      </div>
    </div>
  );
};
export default NavNotification;
