import "../css/Pages.css";
import Operations from "./../../components/Operations";
import {
  DebtIcon,
  ExelIcon,
  PDFIcon,
  Add,
} from "./../../components/icons/icons";
import { useState } from "react";
import MainModal from "./../../components/MainModelP";

const MaterialsManagement = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Operations
        title="ادارة خامات الانتاج "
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
            <button className="operabut pink">
              <PDFIcon />
            </button>
            <button className="operabut teal">
              <ExelIcon />
            </button>
          </>
        }
      />

      <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="إضافة خدمة انتاج جديدة"
        icon={<Add />}
      >
              <div className="divider"></div>

        {/* فورم المستخدم */}
        <div>
          <form action="" className="formcustmor full flexrow">
            <div className="flexcol">
              <label htmlFor="">العملية</label>
              <input type="text" />
            </div>
            <div className="flexcol">
              <label htmlFor="">عدد الكراتين</label>
              <input type="text" />
            </div>
            <div className="flexcol">
              <label htmlFor="">عدد الكور</label>
              <input type="text" />
            </div>
            <div className="flexcol">
              <label htmlFor="">المقاس</label>
              <input type="text" />
            </div>
          </form>
          <button className="buttonglobal bluebutton">اضافة</button>
        </div>
      </MainModal>
    </div>
  );
};

export default MaterialsManagement;
