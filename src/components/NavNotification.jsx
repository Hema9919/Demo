import "./css/NavNotification.css";
import {
  SquerIcon,
  BellIcon,
  ChatIcon,
  UserIcon,
  LogoutIcon,
} from "./icons/icons";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

// const NavNotification = () => {
//   //logout
//   const navigate = useNavigate();
//   const logout = () => {
//     localStorage.removeItem("token"); // حذف التوكن
//     navigate("/"); // رجوع لصفحة اللوجين
//   };

//   return (
//     <div>
//       <div className="Gside nav_not">
//         <div className="squer">
//           <button>
//             <SquerIcon />
//           </button>
//         </div>
//         <div className="buttons">
//           <NavLink to="/notefication">
//             <button>
//               <BellIcon />
//             </button>
//           </NavLink>

//           <button>
//             <ChatIcon />
//           </button>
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

const NavNotification = ({ showTable, setShowTable }) => {
  // logout
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token"); // حذف التوكن
    navigate("/"); // رجوع لصفحة اللوجين
  };

  return (
    <div>
      <div className="Gside nav_not">
        <div className="squer">
          <button onClick={() => setShowTable(!showTable)}>
            <SquerIcon />
          </button>
        </div>
        <div className="buttons">
          <NavLink to="/notefication">
            <button>
              <BellIcon />
            </button>
          </NavLink>

          <button>
            <ChatIcon />
          </button>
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

