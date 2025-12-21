import "../../components/css/SideBar.css";
import { NavLink } from "react-router-dom";
import {
  HomeIcon,
  ClientsIcon,
  CashIcon,
  StoreIcon,
  DebtIcon,
  RecordIcon,
  SettingsIcon,
} from "../../components/icons/icons";
import Logo from "../../assets/images/Logo.png";

const SideBarHR = ({ isOpen, onClose }) => {
  const menuItems = [
    { label: "الرئيسية", icon: <HomeIcon />, path: "/home" },
    { label: "الموظفين", icon: <ClientsIcon />, path: "/employeeshr" },
    {
      label: "الخصومات والاضافات",
      icon: <CashIcon />,
      path: "/deductionsadditionshr",
    },
    { label: "صرف المرتبات", icon: <StoreIcon />, path: "/salarypaymentshr" },
    { label: "التقرير الاسبوعي", icon: <DebtIcon />, path: "/weeklyreporthr" },
    {
      label: "سجل الحضور والانصراف",
      icon: <RecordIcon />,
      path: "/attendancedeparturhr",
    },
    // { label: "الاعدادات", icon: <SettingsIcon />, path: "/settingshr" },
  ];
  const sidebarClass = isOpen ? "side opensidebar" : "side";

  return (
    <div className={sidebarClass}>
      <img src={Logo} alt="Logo" />
      {isOpen && (
        <button
          className="close-sidebar-btn"
          onClick={onClose}
          aria-label="إغلاق القائمة"
        >
          ✕
        </button>
      )}

      <div className="list flex-center">
        {menuItems.map((item) => (
          <NavLink
            to={item.path}
            key={item.label}
            className={({ isActive }) =>
              isActive ? "element active" : "element"
            }
            onClick={onClose} // إغلاق الشريط عند النقر على رابط
          >
            {item.icon}
            <p>{item.label}</p>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default SideBarHR;
