import "./css/Pages.css";

import { useState } from "react";
import SideBar from "../components/SideBar";
import NavNotification from "../components/NavNotification";
import Operations from "../components/Operations";
import {
  EyeIcon,
  ExelIcon,
  PDFIcon,
  FilterIcon,
  SearchIcon,
  ClearIcon,
  ShopIcon,
  Add,
  NetworksIcon,
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
import Targetnumbers from './../components/Targetnumbers';

const Budget = () => {
  const [open, setOpen] = useState(false);
  const targetData = [
    {
      icon: ShopIcon,
      title: "اجمالي المخطط",
      number: 45582,
      change: 12.5,
      isIncrease: true,
    },
    {
      icon: ShopIcon,
      title: "اجمالي الفعلي ",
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
        title="الموازنة"
        icon={<NetworksIcon />}
        actions={
          <>
            <input type="text" placeholder="بحث" className="inputc"/>
            <button className="operabut green">
              <EyeIcon />
            </button>
            <button className="operabut lightgreen">
              <FilterIcon />
            </button>
          </>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label htmlFor="">من تاريخ</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                {" "}
                <label htmlFor="">الى تاريخ</label>
                <input type="text" placeholder="ابحث" />
              </div>
            
            </div>
            <div className="SC">
              {/* <button
                style={{ backgroundColor: "#04307e" }}
                className="operabut"
              >
                <SearchIcon />
              </button> */}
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
        title="إضافة شيك جديد"
        icon={<Add />}
      >
              <div className="divider"></div>

        {/* فورم المستخدم */}
        <div>
          <form action="" className="formcustmor full flexrow flexcol">
            <div className="flexcol">
              <label htmlFor="">القيمة</label>
              <input type="text" />
            </div>
            <div className="flexcol">
              <label htmlFor="">الاسم</label>
              <input type="text" />
            </div>
            <div className="flexcol">
              <label htmlFor="">نوع الشيك</label>
              <input type="text" />
            </div>
            <div className="flexcol">
              <label htmlFor="">وقت التذكير</label>
              <input type="text" />
            </div>
                 <div className="flexcol">
              <label htmlFor="">الحالة</label>
              <input type="text" />
            </div>
                 <div className="flexcol">
              <label htmlFor="">تاريخ الاستحقاق</label>
              <input type="text" />
            </div>
          </form>
          <button className="buttonglobal bluebutton">اضافة</button>
        </div>
      </MainModal>
    </div>
  );
};

export default Budget;
