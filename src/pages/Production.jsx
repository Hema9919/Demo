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
  ProductionIcon,
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
import LableData from './../components/Subcomponents/LableData';
import Number from './../components/Subcomponents/Number';

const Production = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <SideBar />
      <NavNotification />
      <Operations
        title="قائمة الانتاج"
        icon={<ProductionIcon />}
        actions={
          <>
            <input type="text" placeholder="بحث" className="inputc" />
            <button
              className="buttonglobal bluebutton"
              onClick={() => setOpen(true)}
            >
              إضافة جديد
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
        title="إضافة تفاصيل الانتاج"
        icon={<Add />}
      >
        <div className="divider"></div>
        <div>
            <form action="" className="formcustmor">
              <div className="borderdiv">
                <h6 className="titleform">معلومات الانتاج</h6>
                <label htmlFor="">الصنف</label>
                <input type="text" />
                <label htmlFor="">نوع الكرتونة</label>
                <input type="text" />
                <label htmlFor="">العدد</label>
                <input type="text" />
           
              </div>
              <div className="borderdiv full">
                <h6 className="titleform">الاجمالي</h6>
                <Number head="وزن الكرتونة" data="2000"/>
                                <Number head="الوزن الاجمالي" data="3000"/>

              </div>
            </form>
            <button className="buttonglobal bluebutton">اضافة</button>
          </div>
      </MainModal>
    </div>
  );
};

export default Production;
