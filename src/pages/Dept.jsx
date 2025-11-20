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
  CashIcon,
  ShopIcon,
 UserblueIcon
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
import Targetnumbers from "./../components/Targetnumbers";
import Number from "./../components/Subcomponents/Number";
import LableData from "./../components/Subcomponents/LableData";
import UserLable from "../components/Subcomponents/UserLable.";

const Dept = () => {
  const [userType, setUserType] = useState("payment"); // 'debt' أو 'payment'

  const [open, setOpen] = useState(false);
  const targetData = [
    {
      icon: ShopIcon,
      title: "اجمالي العمليات",
      number: 45582,
      change: 12.5,
      isIncrease: true,
    },
    {
      icon: ShopIcon,
      title: "عمليات السداد",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
    {
      icon: ShopIcon,
      title: "المديونية",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
  ];
  return (
    <div>
      <SideBar />
      <NavNotification />
      <Targetnumbers targets={targetData} />

      <Operations
        title="قائمة السداد والمديونية"
        icon={<CashIcon />}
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
                <label htmlFor="">المستخدم</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                {" "}
                <label htmlFor="">نوع المستخدم</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                {" "}
                <label htmlFor="">الطريقة</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                {" "}
                <label htmlFor="">نوع العملية</label>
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
        title="إضافة سداد ومديونية جديدة"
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
                checked={userType === "payment"}
                onChange={() => setUserType("payment")}
              />
              <span className="circle"></span>
              سداد
            </label>
            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="supplier"
                checked={userType === "debt"}
                onChange={() => setUserType("debt")}
              />
              <span className="circle"></span>
              مديونية
            </label>
          </div>
        </div>
        {userType === "payment" && (
          <div className="flexrow">
            <div className="borderdiv">
              <form action="" className="formcustmor formuser">
                <label htmlFor="">العميل</label>
                <input type="text" />
                <label htmlFor="">الطريقة</label>
                <input type="text" />
                <label htmlFor="">التاريخ</label>
                <input type="text" />
                <label htmlFor="">البيان</label>
                <input type="text" />
              </form>
              <button className="buttonglobal bluebutton">اضافة</button>
            </div>
            <div className="borderdiv">
              <UserLable icon=<UserblueIcon/> head="الاسم" text="خالد محمد" />
              <div className="flexrow">
              <UserLable icon=<UserblueIcon/> head="الاسم" text="خالد محمد" />
              <UserLable icon=<UserblueIcon/> head="الاسم" text="خالد محمد" />
              </div>
                <div className="flexrow">
              <UserLable icon=<UserblueIcon/> head="الاسم" text="خالد محمد" />
              <UserLable icon=<UserblueIcon/> head="الاسم" text="خالد محمد" />
              </div>
            </div>
          </div>
        )}
        {/* {userType === "debt" && <Sell />} */}
      </MainModal>
    </div>
  );
};

export default Dept;
