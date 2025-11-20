import "../css/Pages.css";
import Operations from "./../../components/Operations";
import {
  DebtIcon,
  ClearIcon,
  SearchIcon,
  ExelIcon,
  PDFIcon,
  FilterIcon,
  EyeIcon,
  Add,
} from "./../../components/icons/icons";
import { useState } from "react";
import MainModal from "./../../components/MainModelP";

const CartonDetails = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Operations
        title="جدول تفاصيل الكرتونة "
        icon={<DebtIcon />}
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
                <label htmlFor="">النوع</label>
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
        title="إضافة كرتونة جديدة"
        icon={<Add />}
      >
        {/* فورم المستخدم */}
        <div>
          <h5 className="htitle">معلومات العملية</h5>
          <form action="" className="formcustmor full flexrow">
            <div>
              <label htmlFor="">الكرتونة</label>
              <input type="text" />
              <label htmlFor="">وزن الرولي بالطن</label>
              <input type="text" />
              <label htmlFor="">عدد الرول</label>
              <input type="text" />
              <label htmlFor="">النوع</label>
              <input type="text" />
            </div>
            <div>
              <label htmlFor="">طول الرول بالمتر</label>
              <input type="text" />
              <label htmlFor="">عرض الرول</label>
              <input type="text" />
              <label htmlFor="">سعر المتر</label>
              <input type="text" />
            </div>
            <div>
              <label htmlFor="">الطول الاجمالي</label>
              <input type="text" />
              <label htmlFor="">السعر الاجمالي</label>
              <input type="text" />
              <label htmlFor="">وزن الكرتونة بالطن</label>
              <input type="text" />
            </div>
          </form>
          <button className="buttonglobal bluebutton">اضافة</button>
        </div>
      </MainModal>
    </div>
  );
};

export default CartonDetails;
