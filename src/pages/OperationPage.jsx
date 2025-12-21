import "./css/Pages.css";

import { useState, useEffect } from "react";
import SideBar from "./../components/SideBar";
import NavNotification from "./../components/NavNotification";
import Operations from "./../components/Operations";
import {
  ClearIcon,
  Add,
  OperationsIcon,
  NumberCategoryIcon,
  TargetIcon,
  UserblueIcon,
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
import Targetnumbers from "../components/Targetnumbers";
import Buy from "../components/Buyoperation/Buy";
import Sell from "../components/Buyoperation/Sell";
import BuyTable from "../components/Buyoperation/BuyTable";
import SellTable from "../components/Buyoperation/SellTable";
import Layout from "../components/Layout";
import SalesReturnTable from './../components/Buyoperation/SalesReturnTable';

const OperationPage = () => {
  // OperationPage.jsx
  const [filterName, setFilterName] = useState("");
  const [filterDate, setFilterDate] = useState("");

  const [targetData, setTargetData] = useState([]);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          "https://backendthree.mansourpack.com/api/purshase/report",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();
        if (!data.status) return;

        const purchaseCount = data.purchases?.count || 0;
        const purchaseTotal = data.purchases?.total_price || 0;

        const salesCount = data.sales?.count || 0;
        const salesTotal = data.sales?.total_price || 0;

        const totalOperations = purchaseCount + salesCount;

        const totalRemaining = data.debts?.total_remaining || 0;
        const totalPaid = data.debts?.total_paid || 0;

        setTargetData([
          // {
          //   icon: UserblueIcon,
          //   title: "عدد العمليات",
          //   stats: [{ label: "الإجمالي", value: totalOperations }],
          // },
          {
            icon: TargetIcon,
            title: "المشتريات",
            stats: [
              { label: "عدد", value: purchaseCount },
              { label: "الإجمالي", value: purchaseTotal },
            ],
          },
          {
            icon: TargetIcon,
            title: "المبيعات",
            stats: [
              { label: "عدد", value: salesCount },
              { label: "الإجمالي", value: salesTotal },
            ],
          },
          {
            icon: NumberCategoryIcon,
            title: "الديون",
            stats: [
              { label: "المتبقي", value: totalRemaining },
              { label: "المدفوع", value: totalPaid },
            ],
          },
        ]);
      } catch (error) {
        console.error("خطأ في جلب التقرير:", error);
      }
    };

    fetchReport();
  }, []);
  const [open, setOpen] = useState(false);
  const [userType, setUserType] = useState("buy"); // 'sell' أو 'buy'
  const [userType2, setUserType2] = useState("buy"); // 'sell' أو 'buy'

  return (
    <div>
      {/* <SideBar />
      <NavNotification /> */}
      <Layout />
      <Targetnumbers targets={targetData} />
      <Operations
        title="قائمة العمليات"
        icon={<OperationsIcon />}
        actions={
          <>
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
                <label htmlFor="">اسم العميل</label>
                <input
                  type="text"
                  placeholder="ابحث"
                  value={filterName}
                  onChange={(e) => setFilterName(e.target.value)}
                />
              </div>

              <div className="filter">
                <label htmlFor="">التاريخ</label>
                <input
                  type="date"
                  placeholder="ابحث"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                />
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
      {/* جدول المشتريات اول المبيعات */}
<div className="Gside flexcol" style={{ padding: "10px" }}>
        <div className="towbuuton">

        <button
          onClick={() => setUserType2("sell")}
          className="redbutton buttonglobal"
        >
          مبيعات
        </button>
        <button
          onClick={() => setUserType2("buy")}
          className="greenbutton buttonglobal"
        >
          مشتريات
        </button>
        </div>
        <div className="towbuuton">

        {/* <button
          onClick={() => setUserType2("refundsell")}
          className="redbutton buttonglobal"
        >
          مرتجع المبيعات
        </button> */}
        {/* <button
          onClick={() => setUserType2("buy")}
          className="greenbutton buttonglobal"
        >
          مرتجعات المشتريات
        </button> */}
        </div>
      </div>
      {userType2 === "buy" && (
        <BuyTable filterName={filterName} filterDate={filterDate} />
      )}
      {userType2 === "sell" && (
        <SellTable filterName={filterName} filterDate={filterDate} />
      )}
     {userType2 === "refundbuy" && (
        <BuyTable filterName={filterName} filterDate={filterDate} />
      )}
      {userType2 === "refundsell" && (
        <SalesReturnTable filterName={filterName} filterDate={filterDate} />
      )}
      <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="إضافة عملية جديدة"
        icon={<Add />}
      >
        <div className="choose borderdiv">
          <p>نوع العملية</p>
          <div className="check">
            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="customer"
                checked={userType === "buy"}
                onChange={() => setUserType("buy")}
              />
              <span className="circle"></span>
              شراء
            </label>
            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="supplier"
                checked={userType === "sell"}
                onChange={() => setUserType("sell")}
              />
              <span className="circle"></span>
              بيع
            </label>

            {/* <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="supplier"
                checked={userType === "refundsell"}
                onChange={() => setUserType("refundsell")}
              />
              <span className="circle"></span>
              مرتجعات بيع
            </label>

            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="supplier"
                checked={userType === "refundbuy"}
                onChange={() => setUserType("refundbuy")}
              />
              <span className="circle"></span>
              مرتجعات شراء
            </label> */}
          </div>
        </div>
        {userType === "buy" && <Buy />}
        {userType === "sell" && <Sell />}
        {/* {userType === "refundsell" && <Sell />}
        {userType === "refundbuy" && <Buy />} */}
      </MainModal>
    </div>
  );
};

export default OperationPage;
