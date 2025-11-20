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
  NumberCategoryIcon
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
import Targetnumbers from './../components/Targetnumbers';

const Safe = () => {
  const [open, setOpen] = useState(false);
  const targetData = [
    {
      icon: ShopIcon,
      title: "النقدية",
      number: 45582,
      change: 12.5,
      isIncrease: true,
    },
    {
      icon: ShopIcon,
      title: "الشبكات",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
    {
      icon: ShopIcon,
      title: "ايداع",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
        {
      icon: NumberCategoryIcon,
      title: "حساب المصنع",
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
        title="الخزنة"
        icon={<CashIcon />}
        actions={
          <>
            <input type="text" placeholder="بحث" className="inputc"/>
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
                <label htmlFor="">الدور</label>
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
        title="إضافة اذن/شيك الى الخزنة جديد"
        icon={<Add />}
      >
     
        {/* فورم المستخدم */}
          <div>
            <form action="" className="formcustmor formuser">
                <label htmlFor="">العملية</label>
                <input type="text" />
                <label htmlFor="">النوع</label>
                <input type="text" />
                                <label htmlFor="">القيمة</label>
                <input type="text" />
               <label htmlFor="">التاريخ</label>
                <input type="text" />
                   <label htmlFor="">البيان</label>
                <input type="text" />
            </form>
            <button className="buttonglobal bluebutton">اضافة</button>
          </div>
       

     
      </MainModal>
    </div>
  );
};

export default Safe;
