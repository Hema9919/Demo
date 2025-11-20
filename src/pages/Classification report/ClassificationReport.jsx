import "../css/Pages.css";

import { useState } from "react";
import SideBar from "../../components/SideBar";
import NavNotification from "../../components/NavNotification";
import Operations from "../../components/Operations";
import {
  SearchIcon,
  ClearIcon,
  ShopIcon,
  NetworksIcon,
  DebtIcon,
} from "../../components/icons/icons";
/*MainModel*/
import TargetNumberCol from "./../../components/TargetNumberCol";
import ComprehensiveItemReport from "./ComprehensiveItemReport";
import ItemsCarton from "./ItemsCarton";
import CartonDetails from "./CartonDetails";
import MaterialsManagement from "./MaterialsManagement";
import CashbackReports from "./CashbackReports";

const ClassificationReport = () => {
  /*الوان البوتن*/
  const [active, setActive] = useState("report");

  const targetDataone = [
    {
      icon: ShopIcon,
      title: "الأوزان المشتراه",
      number: 45582,
      change: 12.5,
      isIncrease: true,
    },
    {
      icon: ShopIcon,
      title: "الأوزان المباعة",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
  ];
  const targetDatatow = [
    {
      icon: ShopIcon,
      title: "اجمالي سعر المشتريات",
      number: 45582,
      change: 12.5,
      isIncrease: true,
    },
    {
      icon: ShopIcon,
      title: "اجمالي سعر المبيعات",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
    {
      icon: ShopIcon,
      title: "اجمالي سعر المرتجع",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
  ];
  const targetDatathree = [
    {
      icon: ShopIcon,
      title: "متوسط سعر الطن للشراء",
      number: 45582,
      change: 12.5,
      isIncrease: true,
    },
    {
      icon: ShopIcon,
      title: "متوسط سعر الطن للبيع",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
    {
      icon: ShopIcon,
      title: "نسبة وزن المبيعات",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
  ];
  return (
    <div>
      <SideBar />
      <NavNotification />
      <Operations
        title="تقرير الصنف"
        icon={<NetworksIcon />}
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label htmlFor="">الصنف</label>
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
      <div className="flexrow">
        <TargetNumberCol
          targets={targetDataone}
          head={"الأوزان"}
          icon={<DebtIcon />}
        />
        <TargetNumberCol
          targets={targetDatatow}
          head={"الاسعار"}
          icon={<DebtIcon />}
        />
        <TargetNumberCol
          targets={targetDatathree}
          head={"متوسط الاسعار"}
          icon={<DebtIcon />}
        />
      </div>
      <div className="borderdiv Gside flexcol">
        <div className="flexrow">
          <DebtIcon />
          <h5>العمليات</h5>
        </div>
        <div className="flexrow">
          <button
            className={`buttonglobal ${
              active === "report" ? "bluebutton" : "graybutton"
            }`}
            onClick={() => setActive("report")}
          >
            تقرير الصنف الشامل
          </button>


  <button
            className={`buttonglobal ${
              active === "details" ? "bluebutton" : "graybutton"
            }`}
            onClick={() => setActive("details")}
          >
            تفاصيل الكرتونة
          </button>

          <button
            className={`buttonglobal ${
              active === "box" ? "bluebutton" : "graybutton"
            }`}
            onClick={() => setActive("box")}
          >
            الاصناف بالكرتونة
          </button>

        

          <button
            className={`buttonglobal ${
              active === "materials" ? "bluebutton" : "graybutton"
            }`}
            onClick={() => setActive("materials")}
          >
            ادارة الخامات
          </button>

          <button
            className={`buttonglobal ${
              active === "storage" ? "bluebutton" : "graybutton"
            }`}
            onClick={() => setActive("storage")}
          >
            تقارير الخزنة
          </button>
        </div>
      </div>
        {active === "report" && <div><ComprehensiveItemReport/></div>}
        {active === "details" && <div><CartonDetails/> </div>}
        {active === "box" && <div><ItemsCarton/></div>}
        {active === "materials" && <div><MaterialsManagement/></div>}
        {active === "storage" && <div><CashbackReports/></div>}
    </div>
  );
};

export default ClassificationReport;
