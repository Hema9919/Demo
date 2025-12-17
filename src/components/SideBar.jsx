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
} from "./icons/icons";
import Logo from "../assets/images/Logo.png";

const SideBar = () => {
  const menuItems = [
    { label: "الرئيسية", icon: <HomeIcon />, path: "/home" },
    { label: "قائمة العمليات", icon: <OperationsIcon />, path: "/operation" },
    { label: "العملاء والموردين", icon: <ClientsIcon />, path: "/clients" },
    { label: "المستخدمين", icon: <ClientsIcon />, path: "/user" },
    { label: "الخزنة", icon: <CashIcon />, path: "/cash" },
    { label: "المخزن", icon: <StoreIcon />, path: "/store" },
    { label: "السداد والمديونية", icon: <DebtIcon />, path: "/debt" },
    {
      label: "حساب المصنع",
      icon: <FactoryaccountIcon />,
      path: "/factory-account",
    },
    { label: "السجل", icon: <RecordIcon />, path: "/record" },
    { label: "كشف حساب", icon: <AccountstatementIcon />, path: "/statement" },
    {
      label: "اذن التسليم",
      icon: <DeliverypermitIcon />,
      path: "/delivery-permit",
    },
    { label: "الفاتورة", icon: <InvoiceIcon />, path: "/invoice" },
    { label: "الشيكات", icon: <NetworksIcon />, path: "/networks" },
    {
      label: "تقرير الصنف",
      icon: <ItemreportIcon />,
      path: "/classificationreport",
    },
    { label: "الانتاج", icon: <ProductionIcon />, path: "/production" },
    { label: "ادارة الموظفين", icon: <StaffmanagementIcon />, path: "/staff" },
    { label: "الاعدادات", icon: <SettingsIcon />, path: "/settings" },

    { label: "الموازنة", icon: <SettingsIcon />, path: "/budget" },
    { label: "طلبات العملاء", icon: <SettingsIcon />, path: "/orders" },
    { label: "HR (Human Resources)", icon:  <StaffmanagementIcon />, path: "/employeeshr" },
  ];

  return (
    <div className="side flex-center">
      <img src={Logo} alt="Logo" />

      <div className="list flex-center">
        {menuItems.map((item) => (
          <NavLink
            to={item.path}
            key={item.label}
            className={({ isActive }) =>
              isActive ? "element active" : "element"
            }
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
