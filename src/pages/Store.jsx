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
  StoreIcon,
  UploadIcon
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
const Store = () => {
  const targetData = [
    {
      icon: ShopIcon,
      title: "عدد الاصناف",
      number: 45582,
      change: 12.5,
      isIncrease: true,
    },
    {
      icon: NumberCategoryIcon,
      title: "عدد الاصناف المطلوبة",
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
        title="قائمة الاصناف في المخزن"
        icon={<StoreIcon />}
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
                {" "}
                <label htmlFor="">الصنف</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                <label htmlFor="">الحالة</label>
                <input type="text" placeholder="ابحث" />
              </div>

              <div className="filter">
                {" "}
                <label htmlFor="">تاريخ الاضافة</label>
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
        {/* فورم العميل */}
        <div>
          <form action="" className="formcustmor">
            <div className="borderdiv full">
              <h6 className="titleform">معلومات الصنف</h6>
              <label htmlFor="">اسم الصنف</label>
              <input type="text" />
              <label htmlFor="">
                {" "}
                القسم <span>(اختياري)</span>{" "}
              </label>
              <input type="text" />
              <label htmlFor="">الوحدة</label>
              <input type="text" />
              <label htmlFor="">المخزون</label>
              <input type="text" />
              <label htmlFor="">الحد الادنى</label>
              <input type="text" />
              <label htmlFor="">الوزن المتوفر</label>
              <input type="text" />
              <label htmlFor="">البيان والملاحظات</label>
              <input type="text" />
         <div className="upload-container">
  <label className="upload-label">الصور <span>(اختياري)</span></label>

  <div className="dropzone">
    <input
      type="file"
      accept="image/png, image/jpeg, application/pdf"
      className="file-input"
    />

    <div className="dropzone-content">
      <span>يرجى رفع المرفقات بصيغة PNG أو JPG أو PDF.</span>
      <span className="upload-icon"><UploadIcon/></span>
    </div>
  </div>
</div>

            </div>
          </form>
          <button className="buttonglobal bluebutton">اضافة</button>
        </div>
      </MainModal>
    </div>
  );
};

export default Store;
