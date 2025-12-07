import "./css/Pages.css";
import { useState } from "react";
import SideBar from "./../components/SideBar";
import NavNotification from "./../components/NavNotification";
import Targetnumbers from "./../components/Targetnumbers";
import Operations from "../components/Operations";
import Success from "../components/Subcomponents/Success";

import {
  ShopIcon,
  ClientsIcon,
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
  const token = localStorage.getItem("token");

  const [userType, setUserType] = useState("customer"); // 'customer' أو 'supplier'
  const [success, setSuccess] = useState(false);

  {
    /* فورم العميل */
  }
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
    name_user: "",
    password: "",
    sort_type: "عميل", // دايماً عميل زي ما قلت
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch(
        "https://backendtwo.mansourpack.com/api/client/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // ← هنا خط التوكن
          },

          body: JSON.stringify(form),
        }
      );

      const data = await res.json();
      console.log(data);
        setSuccess(true);
        setForm({
          name: "",
          phone: "",
          address: "",
          note: "",
          name_user: "",
          password: "",
          sort_type: "عميل",
        });
        setTimeout(() => setSuccess(false), 3000);
      } catch (error) {
      console.error(error);
      alert("حدث خطأ أثناء الإضافة");
    }
  };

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
            {/* <input type="text" placeholder="بحث" /> */}
            <button
              className="buttonglobal bluebutton"
              onClick={() => setOpen(true)}
            >
              إضافة جديد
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
            <form className="formcustmor" onSubmit={(e) => e.preventDefault()}>
              <div className="borderdiv">
                <h6 className="titleform">معلومات العميل</h6>

                <label>الاسم</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                />

                <label>رقم الهاتف</label>
                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                />

                <label>العنوان</label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                />

                <label>ملاحظات</label>
                <input
                  type="text"
                  name="note"
                  value={form.note}
                  onChange={handleChange}
                />
              </div>

              <div className="borderdiv">
                <h6 className="titleform">معلومات الحساب</h6>

                <label>اسم المستخدم</label>
                <input
                  type="text"
                  name="name_user"
                  value={form.name_user}
                  onChange={handleChange}
                />

                <label>كلمة المرور</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                />
              </div>
            </form>
            <button className="buttonglobal bluebutton" onClick={handleSubmit}>
              اضافة
            </button>{" "}
          </div>
        )}
        {success && <Success />}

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
