import "./css/Pages.css";

import { useState } from "react";
import SideBar from "./../components/SideBar";
import NavNotification from "./../components/NavNotification";
import Operations from "./../components/Operations";
import {
  DeliverypermitIcon,
  EyeIcon,
  ExelIcon,
  PDFIcon,
  FilterIcon,
  SearchIcon,
  ClearIcon,
  Add,
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";

const DeliveryPermit = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <SideBar />
      <NavNotification />
      <Operations
        title="اذن التسليم"
        icon={<DeliverypermitIcon />}
        actions={
          <>
            <input type="text" placeholder="بحث" />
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
                <label htmlFor="">رقم الصنف</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                {" "}
                <label htmlFor="">اسم الصنف</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                {" "}
                <label htmlFor="">نوع الكرتونة</label>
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
        title="إضافة اذن تسليم جديد"
        icon={<Add />}
      >
        <div className="divider"></div>
      </MainModal>
    </div>
  );
};

export default DeliveryPermit;
