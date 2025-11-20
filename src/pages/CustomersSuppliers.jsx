import "./css/Pages.css";
import { useState } from "react";
import SideBar from "./../components/SideBar";
import NavNotification from "./../components/NavNotification";
import Targetnumbers from "./../components/Targetnumbers";
import Operations from "../components/Operations";
import {
  ShopIcon,
  ClientsIcon,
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
const CustomersSuppliers = () => {
  const targetData = [
    {
      icon: ShopIcon,
      title: "اجمالي العملاء والموردين",
      number: 45582,
      change: 12.5,
      isIncrease: true,
    },
    {
      icon: ShopIcon,
      title: "اجمالي العملاء",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
    {
      icon: ShopIcon,
      title: "اجمالي الموردين",
      number: 67890,
      change: 8.7,
      isIncrease: true,
    },
  ];
  const [open, setOpen] = useState(false);

  const [userType, setUserType] = useState("customer"); // 'customer' أو 'supplier'

  return (
    <div>
      <SideBar />
      <NavNotification />
      <Targetnumbers targets={targetData} />
      <Operations
        title="العملاء والموردين"
        icon={<ClientsIcon />}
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
                <label htmlFor="">رقم العملية</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                {" "}
                <label htmlFor="">المورد</label>
                <input type="text" placeholder="ابحث" />
              </div>
              <div className="filter">
                {" "}
                <label htmlFor="">الصنف</label>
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
        title="إضافة عميل جديد"
        icon={<Add />}
      >
        <div className="choose borderdiv">
          <p>نوع المستخدم</p>
          <div className="check">
            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="customer"
                checked={userType === "customer"}
                onChange={() => setUserType("customer")}
              />
              <span className="circle"></span>
              عميل
            </label>
            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="supplier"
                checked={userType === "supplier"}
                onChange={() => setUserType("supplier")}
              />
              <span className="circle"></span>
              مورد
            </label>
          </div>
        </div>
        {/* فورم العميل */}
        {userType === "customer" && (
          <div>
            <form action="" className="formcustmor">
              <div className="borderdiv">
                <h6 className="titleform">معلومات العميل</h6>
                <label htmlFor="">الاسم</label>
                <input type="text" />
                <label htmlFor="">رقم الهاتف</label>
                <input type="text" />
                <label htmlFor="">العنوان</label>
                <input type="text" />
                <label htmlFor="">ملاحظات</label>
                <input type="text" />
              </div>
              <div className="borderdiv">
                <h6 className="titleform">معلومات الحساب</h6>
                <label htmlFor="">اسم المستخدم</label>
                <input type="text" />
                <label htmlFor="">البريد الالكتروني</label>
                <input type="text" />
                <label htmlFor="">كلمة المرور</label>
                <input type="text" />
              </div>
            </form>
            <button className="buttonglobal bluebutton">اضافة</button>
          </div>
        )}

        {/* فورم المورد */}
        {userType === "supplier" && (
          <div>
            <form action="">
              <div className="formcustmor">
                <div className="borderdiv">
                  <h6 className="titleform">معلومات المورد</h6>
                  <label htmlFor="">الاسم</label>
                  <input type="text" />
                  <label htmlFor="">رقم الهاتف</label>
                  <input type="text" />
                  <label htmlFor="">العنوان</label>
                  <input type="text" />
                  <label htmlFor="">ملاحظات</label>
                  <input type="text" />
                </div>
                <div className="borderdiv">
                  <h6 className="titleform">معلومات الحساب</h6>
                  <label htmlFor="">اسم المستخدم</label>
                  <input type="text" />
                  <label htmlFor="">البريد الالكتروني</label>
                  <input type="text" />
                  <label htmlFor="">كلمة المرور</label>
                  <input type="text" />
                </div>
              </div>

              <form action="" className="borderdiv">
                <div>
                  <h6 className="titleform">تفاصيل التوريد</h6>
                  <label htmlFor="">الصنف</label>
                  <input type="text" />
                  <label htmlFor="">الوصف</label>
                  <input type="text" />
                  <label htmlFor="">النوع</label>
                  <input type="text" />
                  <label htmlFor="">الوزن</label>
                  <input type="text" />
                </div>
                <button
                  className="buttonglobal bluebutton"
                  style={{ marginTop: "10px" }}
                >
                  اضافة مادة جديدة
                </button>
              </form>
            </form>
            <button className="buttonglobal bluebutton">اضافة</button>
          </div>
        )}
      </MainModal>
    </div>
  );
};

export default CustomersSuppliers;
