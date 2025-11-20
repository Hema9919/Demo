import "./css/NavNotification.css";
import { SquerIcon, BellIcon, ChatIcon, UserIcon } from "./icons/icons";
import { NavLink } from "react-router-dom";

const NavNotification = () => {
  return (
    <div>
      <div className="Gside nav_not">
        <div className="squer">
          <button>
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
        </div>
      </div>
    </div>
  );
};

export default NavNotification;
