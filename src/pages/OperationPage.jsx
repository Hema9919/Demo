import "./css/Pages.css";

import { useState } from "react";
import SideBar from "./../components/SideBar";
import NavNotification from "./../components/NavNotification";
import Operations from "./../components/Operations";
import {
  EyeIcon,
  ExelIcon,
  PDFIcon,
  FilterIcon,
  SearchIcon,
  ClearIcon,
  Add,
  OperationsIcon,
  NumberCategoryIcon,
  TargetIcon,
  UserblueIcon,
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
import Targetnumbers from "../components/Targetnumbers";
import Buy from "./../components/Buy";
import Sell from './../components/Sell';

const OperationPage = () => {
  const targetData = [
    {
      icon: UserblueIcon,
      title: "عدد العمليات",
      number: 45582,
      change: 12.5,
      isIncrease: true,
    },
    {
      icon: NumberCategoryIcon,
      title: "عدد الشراء",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
    {
      icon: TargetIcon,
      title: "عدد البيع",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
  ];
  const [open, setOpen] = useState(false);
  const [userType, setUserType] = useState("buy"); // 'sell' أو 'buy'

  return (
    <div>
      <SideBar />
      <NavNotification />
      <Targetnumbers targets={targetData} />
      <Operations
        title="قائمة العمليات"
        icon={<OperationsIcon />}
        actions={
          <>
            <input type="text" placeholder="بحث" className="inputc" />
            <button
              className="buttonglobal bluebutton"
              onClick={() => setOpen(true)}
            >
              إضافة جديد
            </button>
            <button className="operabut green">
              <EyeIcon />
            </button>
            <button className="operabut lightgreen">
              <FilterIcon />
            </button>
            <button className="operabut pink">
              <PDFIcon />
            </button>
            <button className="operabut teal">
              <ExelIcon />
            </button>
          </>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label htmlFor="">رقم العملية</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                {" "}
                <label htmlFor="">المورد</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                {" "}
                <label htmlFor="">الصنف</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                {" "}
                <label htmlFor="">التاريخ</label>
                <input type="text" placeholder="ابحث" />
              </div>
            </div>
            <div className="SC">
              <button
                style={{ backgroundColor: "#04307e" }}
                className="operabut"
              >
                <SearchIcon />
              </button>
              <button
                style={{ backgroundColor: "#62b7e5" }}
                className="operabut"
              >
                <ClearIcon />
              </button>
            </div>
          </div>
        }
      />
      <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="إضافة عملية جديدة"
        icon={<Add />}
        
      >
        <div className="divider"></div>
        <div className="choose borderdiv">
          <p>نوع العملية</p>
          <div className="check">
            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="customer"
                checked={userType === "buy"}
                onChange={() => setUserType("buy")}
              />
              <span className="circle"></span>
              شراء
            </label>
            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="supplier"
                checked={userType === "sell"}
                onChange={() => setUserType("sell")}
              />
              <span className="circle"></span>
              بيع
            </label>
          </div>
        </div>
        {userType === "buy" && <Buy />}
                {userType === "sell" && <Sell />}

      </MainModal>
    </div>
  );
};

export default OperationPage;
