import "./css/Pages.css";
import { useState } from "react";
import SideBar from "../components/SideBar";
import NavNotification from "../components/NavNotification";
import Targetnumbers from "../components/Targetnumbers";
import Operations from "../components/Operations";
import {
  ShopIcon,
  EyeIcon,
  ExelIcon,
  PDFIcon,
  FilterIcon,
  SearchIcon,
  ClearIcon,
  NumberCategoryIcon,
  Add,
AccountstatementIcon,
  UploadIcon
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
const Statement = () => {
  const targetData = [
    {
      icon: ShopIcon,
      title: "اجمالي العمليات",
      number: 45582,
      change: 12.5,
      isIncrease: true,
    },
    {
      icon: NumberCategoryIcon,
      title: "عمليات السداد",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
        {
      icon: NumberCategoryIcon,
      title: "مديونية",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
  ];
  const [open, setOpen] = useState(false);

  return (
    <div>
      <SideBar />
      <NavNotification />
      <Targetnumbers targets={targetData} />
      <Operations
        title="كشف حساب"
        icon={<AccountstatementIcon />}
        actions={
          <>
            <input type="text" placeholder="بحث" className="inputc"/>
            {/* <button
              className="buttonglobal bluebutton"
              onClick={() => setOpen(true)}
            >
              إضافة جديد
            </button> */}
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
                <label htmlFor="">العميل او المورد</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                <label htmlFor="">من التاريخ</label>
                <input type="text" placeholder="ابحث" />
              </div>

              <div className="filter">
                {" "}
                <label htmlFor="">الى التاريخ</label>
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
        title="إضافة صنف جديد"
        icon={<Add />}
      >
    
      </MainModal>
    </div>
  );
};

export default Statement;
