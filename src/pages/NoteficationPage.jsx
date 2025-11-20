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
  Add,
  AccountstatementIcon,
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
const NoteficationPage = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <SideBar />
      <NavNotification />
      <Operations
        title="قائمة الااشعارات"
        icon={<AccountstatementIcon />}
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
                {" "}
                <label htmlFor="">عنوان الاشعار</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                <label htmlFor="">تاريخ الاشعار</label>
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
        title="إضافة اشعار جديد"
        icon={<Add />}
      >
        <div>
          <form action="" className="formcustmor formuser">
            <label htmlFor="">عنوان الاشعار</label>
            <input type="text" />
            <label htmlFor="">المستخدم</label>
            <input type="text" />
            <label htmlFor="">وصف الاشعار</label>
            <input type="text" />
          </form>
          <button className="buttonglobal bluebutton">اضافة</button>
        </div>
      </MainModal>
    </div>
  );
};

export default NoteficationPage;
