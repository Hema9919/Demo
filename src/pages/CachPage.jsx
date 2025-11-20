import "./css/Pages.css";

import { useState } from "react";
import SideBar from "../components/SideBar";
import NavNotification from "../components/NavNotification";
import Operations from "../components/Operations";
import {
  DeliverypermitIcon,
  EyeIcon,
  ExelIcon,
  PDFIcon,
  FilterIcon,
  SearchIcon,
  ClearIcon,
  Add,
  NetworksIcon,
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";

const CachPage = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <SideBar />
      <NavNotification />
      <Operations
        title="قائمة تنبيهات الشيكات"
        icon={<NetworksIcon />}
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
                <label htmlFor="">رقم الشيك</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                {" "}
                <label htmlFor="">العميل</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                {" "}
                <label htmlFor="">الحالة</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                {" "}
                <label htmlFor="">تاريخ الاستحقاق</label>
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

export default CachPage;
