// import "./css/SideBar.css";

// import { NavLink } from "react-router-dom";
// import {
//   HomeIcon,
//   ClientsIcon,
//   CashIcon,
//   StoreIcon,
//   DebtIcon,
//   FactoryaccountIcon,
//   RecordIcon,
//   AccountstatementIcon,
//   DeliverypermitIcon,
//   InvoiceIcon,
//   NetworksIcon,
//   ItemreportIcon,
//   ProductionIcon,
//   StaffmanagementIcon,
//   SettingsIcon,
//   OperationsIcon,
// } from "./icons/icons";
// import Logo from "../assets/images/Logo.png";

// const SideBar = ({ show, closeSide }) => {
//   const menuItems = [
//     { label: "الرئيسية", icon: <HomeIcon />, path: "/home" },
//     { label: "قائمة العمليات", icon: <OperationsIcon />, path: "/operation" },
//     { label: "العملاء والموردين", icon: <ClientsIcon />, path: "/clients" },
//     { label: "المستخدمين", icon: <ClientsIcon />, path: "/user" },
//     { label: "الخزنة", icon: <CashIcon />, path: "/cash" },
//     { label: "المخزن", icon: <StoreIcon />, path: "/store" },
//     { label: "السداد والمديونية", icon: <DebtIcon />, path: "/debt" },
//     {
//       label: "حساب المصنع",
//       icon: <FactoryaccountIcon />,
//       path: "/factory-account",
//     },
//     { label: "السجل", icon: <RecordIcon />, path: "/record" },
//     { label: "كشف حساب", icon: <AccountstatementIcon />, path: "/statement" },
//     {
//       label: "اذن التسليم",
//       icon: <DeliverypermitIcon />,
//       path: "/delivery-permit",
//     },
//     { label: "الفاتورة", icon: <InvoiceIcon />, path: "/invoice" },
//     { label: "الشيكات", icon: <NetworksIcon />, path: "/networks" },
//     {
//       label: "تقرير الصنف",
//       icon: <ItemreportIcon />,
//       path: "/classificationreport",
//     },
//     { label: "الانتاج", icon: <ProductionIcon />, path: "/production" },
//     { label: "ادارة الموظفين", icon: <StaffmanagementIcon />, path: "/staff" },
    
//     { label: "الموازنة", icon: <SettingsIcon />, path: "/budget" },
//     { label: "طلبات العملاء", icon: <SettingsIcon />, path: "/orders" },
//     { label: "الموارد البشرية", icon:  <StaffmanagementIcon />, path: "/employeeshr" },
//     { label: "الاعدادات", icon: <SettingsIcon />, path: "/settings" },
//   ];

//   return (
//     <div className="side">
//       <img src={Logo} alt="Logo" />

//       <div className="list flex-center">
//         {menuItems.map((item) => (
//           <NavLink
//             to={item.path}
//             key={item.label}
//             className={({ isActive }) =>
//               isActive ? "element active" : "element"
//             }
//           >
//             {item.icon}
//             <p>{item.label}</p>
//           </NavLink>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default SideBar;


import "./css/SideBar.css";
import { NavLink } from "react-router-dom";
import {
  HomeIcon,
  ClientsIcon,
  CashIcon,
  StoreIcon,
  DebtIcon,
  FactoryaccountIcon,
  RecordIcon,
  AccountstatementIcon,
  DeliverypermitIcon,
  InvoiceIcon,
  NetworksIcon,
  ItemreportIcon,
  ProductionIcon,
  StaffmanagementIcon,
  SettingsIcon,
  OperationsIcon,
  BellIcon,
} from "./icons/icons";
import Logo from "../assets/images/Logo.png";
import { CloseIcon } from "./icons/icons"; // أضف هذه الأيقونة

const SideBar = ({ isOpen, onClose }) => {
  const menuItems = [
    { label: "الرئيسية", icon: <HomeIcon />, path: "/home" },
    { label: "قائمة العمليات", icon: <OperationsIcon />, path: "/operation" },
    { label: "العملاء والموردين", icon: <ClientsIcon />, path: "/clients" },
    // { label: "المستخدمين", icon: <ClientsIcon />, path: "/user" },
    { label: "الخزنة", icon: <CashIcon />, path: "/cash" },
    { label: "المخزن", icon: <StoreIcon />, path: "/store" },
    { label: "السداد والمديونية", icon: <DebtIcon />, path: "/debt" },
    {
      label: "حساب المصنع",
      icon: <FactoryaccountIcon />,
      path: "/factory-account",
    },
    // { label: "السجل", icon: <RecordIcon />, path: "/record" },
    { label: "كشف حساب", icon: <AccountstatementIcon />, path: "/statement" },
    {
      label: "اذن التسليم",
      icon: <DeliverypermitIcon />,
      path: "/delivery-permit",
    },
    // { label: "الفاتورة", icon: <InvoiceIcon />, path: "/invoice" },
    { label: "الشيكات", icon: <NetworksIcon />, path: "/checks" },
    // {
    //   label: "تقرير الصنف",
    //   icon: <ItemreportIcon />,
    //   path: "/classificationreport",
    // },
    { label: "الانتاج", icon: <ProductionIcon />, path: "/production" },
    // { label: "ادارة الموظفين", icon: <StaffmanagementIcon />, path: "/staff" },
    { label: "طلبات العملاء", icon: <ClientsIcon />, path: "/orders" },
    { label: "الموارد البشرية", icon:  <StaffmanagementIcon />, path: "/employeeshr" },
    { label: "الموازنة", icon: <SettingsIcon />, path: "/budget" },
        { label: "الاشعارات", icon: <BellIcon />, path: "/notefication" },

    { label: "الاعدادات", icon: <SettingsIcon />, path: "/settings" },
  ];

  // أضف الكلاس opensidebar عندما يكون الشريط مفتوحاً في الموبايل
  const sidebarClass = isOpen ? "side opensidebar" : "side";

  return (
    <div className={sidebarClass}>
      <img src={Logo} alt="Logo" />
      
      {/* زر الإغلاق - يظهر فقط في الموبايل عندما يكون الشريط مفتوحاً */}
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

export default SideBar;
