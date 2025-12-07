import "./css/Pages.css";

import { useState, useEffect } from "react";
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
  CashIcon,
  ShopIcon,
  NumberCategoryIcon,
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
import Targetnumbers from "./../components/Targetnumbers";
import Success from "./../components/Subcomponents/Success";
import TableView from "./../components/Subcomponents/TableView";

const Safe = () => {
  const [open, setOpen] = useState(false);
  const token = localStorage.getItem("token");
  const [success, setSuccess] = useState(false);

  /*تحديدالفورم*/
  const [operation, setOperation] = useState(""); // صرف أو استلام

  /*Targetnumbers*/
  const [targetData, setTargetData] = useState([]);
  const fetchData = async () => {
    try {
      const res = await fetch(
        "https://backendtwo.mansourpack.com/api/report-financial/index",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const data = await res.json();

      if (!data.status) return;

      const breakdown = data.overall.breakdown;

      // بناء البيانات حسب المطلوب
      const formattedData = [
        {
          icon: ShopIcon,
          title: "النقدية",
          numberin: breakdown.cash.in,
          numberout: breakdown.cash.out,
        },
        {
          icon: ShopIcon,
          title: "الشيكات",
          numberin: breakdown.cheque.in,
          numberout: breakdown.cheque.out,
        },
        {
          icon: ShopIcon,
          title: "ايداع",
          numberin: breakdown.deposit.in,
          numberout: breakdown.deposit.out,
        },
        {
          icon: NumberCategoryIcon,
          title: "حساب المصنع",
          number: data.overall.total_current_balance,
          numberin: data.overall.total_in,
          numberout: data.overall.total_out,
        },
      ];

      setTargetData(formattedData);
    } catch (error) {
      console.log("Error loading financial data:", error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  {
    /* ========= نموذج شيكات ========= */
  }
  const [transKind, setTransKind] = useState("in");
  const [cheqValue, setCheqValue] = useState("");
  const [cheqDate, setCheqDate] = useState("");
  const [cheqDetails, setCheqDetails] = useState("");
  const [cheqCode, setCheqCode] = useState("");

  const [boxOptions, setBoxOptions] = useState([]);
  const [chosenBox, setChosenBox] = useState("");

  // تحميل الحسابات
  useEffect(() => {
    fetch("https://backendtwo.mansourpack.com/api/cash-box/index", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        const text = await res.text();

        try {
          const parsed = JSON.parse(text);
          return parsed;
        } catch {
          console.error("الرد ليس JSON:", text);
          return { data: [] };
        }
      })
      .then((response) => {
        if (response?.data) {
          setBoxOptions(response.data);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const sendCheque = async (e) => {
    e.preventDefault();

    const bodyData = {
      operation_type: transKind, // in أو out
      cheque_number: cheqCode,
      bank_name: "National Bank", // تقدر تخليه input لو عايز
      due_date: cheqDate,
      amount: parseFloat(cheqValue),
      description: cheqDetails,
      cash_box_id: chosenBox,
    };

    try {
      const response = await fetch(
        "https://backendtwo.mansourpack.com/api/cheque/store",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(bodyData),
        }
      );

      const result = await response.json();
      console.log(result);
      setSuccess(true);
      fetchData();
      fetchData2();
    } catch (error) {
      console.error(error);
      alert("حدث خطأ أثناء إضافة الشيك");
    }
  };
  {
    /* ========= نموذج نقدية ========= */
  }

  const [transType, setTransType] = useState("in");
  const [cashValue, setCashValue] = useState("");
  const [transDate, setTransDate] = useState("");
  const [notes, setNotes] = useState("");
  const [boxList, setBoxList] = useState([]);
  const [activeBox, setActiveBox] = useState("");

  // تحميل بيانات صناديق النقدية
  useEffect(() => {
    fetch("https://backendtwo.mansourpack.com/api/cash-box/index", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        const text = await res.text();
        try {
          return JSON.parse(text);
        } catch {
          console.error("الرد ليس JSON:", text);
          return { data: [] };
        }
      })
      .then((response) => {
        if (response?.data) {
          setBoxList(response.data);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const submitCashEntry = async (e) => {
    e.preventDefault();

    const sendBody = {
      operation_type: transType,
      amount: parseFloat(cashValue),
      description: notes,
      cash_box_id: activeBox,
    };

    try {
      const response = await fetch(
        "https://backendtwo.mansourpack.com/api/cash/store",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(sendBody),
        }
      );

      const result = await response.json();
      console.log(result);
      setSuccess(true);
      fetchData();
      fetchData2();
    } catch (error) {
      console.error(error);
      alert("حدث خطأ أثناء الإرسال");
    }
  };

  {
    /* ========= نموذج ايداع ========= */
  }

  const [flowType, setFlowType] = useState("in");
  const [depositValue, setDepositValue] = useState("");
  const [depositDate, setDepositDate] = useState("");
  const [depositNote, setDepositNote] = useState("");
  const [orderRef, setOrderRef] = useState("");

  const [boxArray, setBoxArray] = useState([]);
  const [pickedBox, setPickedBox] = useState("");

  // تحميل الحسابات
  useEffect(() => {
    fetch("https://backendtwo.mansourpack.com/api/cash-box/index", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        const text = await res.text();
        try {
          const parsed = JSON.parse(text);
          return parsed;
        } catch {
          console.error("ليس JSON:", text);
          return { data: [] };
        }
      })
      .then((response) => {
        if (response?.data) {
          setBoxArray(response.data);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  // إرسال البيانات
  const sendDeposit = async (e) => {
    e.preventDefault();

    const formData = {
      operation_type: flowType,
      order_number: orderRef,
      amount: parseFloat(depositValue),
      description: depositNote,
      cash_box_id: pickedBox,
    };

    try {
      const res = await fetch(
        "https://backendtwo.mansourpack.com/api/deposit/store",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await res.json();
      console.log(result);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);

        fetchData();
      fetchData2();
    } catch (err) {
      console.error(err);
      alert("حدث خطأ أثناء إضافة الإيداع");
    }
  };

  /******************************************************table*/
  const [showTable, setShowTable] = useState(true);
  const columns = [
    { label: "#", key: "index" },
    { label: "العملية", key: "type" },
    { label: "الكمية", key: "amount" },
    { label: "البيان", key: "description" },
    { label: "تاريخ الإضافة", key: "created_at" },
  ];

  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  // فلاتر مختلفة عن اللي قبلها
  const [trxFilters, setTrxFilters] = useState({
    type: "",
    amount: "",
    date: "",
  });

  const fetchData2 = () => {
    fetch("https://backendtwo.mansourpack.com/api/report-financial/index", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setTransactions(data.recent_transactions || []);
        setFilteredTransactions(data.recent_transactions || []);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchData2();
  }, []);

  /*فلتر*/
  // FILTERS
  const [page, setPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    const result = transactions.filter((trx) => {
      const matchType = trxFilters.type
        ? trx.type.includes(trxFilters.type)
        : true;

      const matchAmount = trxFilters.amount
        ? trx.amount.toString().includes(trxFilters.amount)
        : true;

      const matchDate = trxFilters.date
        ? trx.created_at.startsWith(trxFilters.date)
        : true;

      return matchType && matchAmount && matchDate;
    });

    setFilteredTransactions(result);
  }, [trxFilters, transactions]);

  const clearFilters = () => {
    setTrxFilters({
      type: "",
      amount: "",
      date: "",
    });
  };

  return (
    <div>
      <SideBar />
      <NavNotification />
      <Targetnumbers targets={targetData} />

      <Operations
        title="الخزنة"
        icon={<CashIcon />}
        actions={
          <>
            {/* <input type="text" placeholder="بحث" className="inputc"/> */}
            <button
              className="buttonglobal bluebutton"
              onClick={() => setOpen(true)}
            >
              إضافة جديد
            </button>
            {/* <button className="operabut green">
              <EyeIcon />
            </button> */}
            {/* <button className="operabut lightgreen">
              <FilterIcon />
            </button> */}
          </>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label>العملية</label>
                <input
                  type="text"
                  placeholder="ابحث"
                  value={trxFilters.type}
                  onChange={(e) =>
                    setTrxFilters({ ...trxFilters, type: e.target.value })
                  }
                />
              </div>

              <div className="filter">
                <label>القيمة</label>
                <input
                  type="text"
                  placeholder="ابحث"
                  value={trxFilters.amount}
                  onChange={(e) =>
                    setTrxFilters({ ...trxFilters, amount: e.target.value })
                  }
                />
              </div>

              <div className="filter">
                <label>التاريخ</label>
                <input
                  type="date"
                  value={trxFilters.date}
                  onChange={(e) =>
                    setTrxFilters({ ...trxFilters, date: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="SC">
              <button
                style={{ backgroundColor: "#62b7e5" }}
                className="operabut"
                onClick={clearFilters}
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
        title="إضافة عملية جديدة"
        icon={<Add />}
      >
        {/* فورم المستخدم */}
        <div>
          <label>النوع</label>
          <select
            value={operation}
            onChange={(e) => setOperation(e.target.value)}
          >
            <option value="">اختر النوع</option>
            <option value="cach">شيكات</option>
            <option value="nkdya">نقدية</option>
            <option value="edaa">ايداع</option>
          </select>

          {/* ========= نموذج شيكات ========= */}
          {operation === "cach" && (
            <>
              <h4>فورم شيكات</h4>
              <form onSubmit={sendCheque} className="formcustmor formuser">
                <label>العملية</label>
                <select
                  value={transKind}
                  onChange={(e) =>
                    setTransKind(e.target.value === "صرف" ? "out" : "in")
                  }
                >
                  <option>استلام</option>
                  <option>صرف</option>
                </select>

                <label>رقم الشيك</label>
                <input
                  type="text"
                  value={cheqCode}
                  onChange={(e) => setCheqCode(e.target.value)}
                />

                <label>القيمة</label>
                <input
                  type="text"
                  value={cheqValue}
                  onChange={(e) => setCheqValue(e.target.value)}
                />

                <label>التاريخ</label>
                <input
                  type="date"
                  value={cheqDate}
                  onChange={(e) => setCheqDate(e.target.value)}
                />

                <label>البيان</label>
                <input
                  type="text"
                  value={cheqDetails}
                  onChange={(e) => setCheqDetails(e.target.value)}
                />

                <label>الحساب</label>
                <select
                  value={chosenBox}
                  onChange={(e) => setChosenBox(e.target.value)}
                >
                  <option value="">اختر الحساب</option>

                  {boxOptions.map((box) => (
                    <option key={box.id} value={box.id}>
                      {box.name}
                    </option>
                  ))}
                </select>

                <button type="submit" className="buttonglobal bluebutton">
                  اضافة
                </button>
              </form>
            </>
          )}

          {/* ========= نموذج نقدية ========= */}
          {operation === "nkdya" && (
            <>
              <h4>فورم النقدية</h4>
              <form onSubmit={submitCashEntry} className="formcustmor formuser">
                <label>العملية</label>
                <select
                  onChange={(e) =>
                    setTransType(e.target.value === "صرف" ? "out" : "in")
                  }
                >
                  <option>استلام</option>
                  <option>صرف</option>
                </select>

                <label>القيمة</label>
                <input
                  type="number"
                  value={cashValue}
                  onChange={(e) => setCashValue(e.target.value)}
                />

                <label>التاريخ</label>
                <input
                  type="date"
                  value={transDate}
                  onChange={(e) => setTransDate(e.target.value)}
                />

                <label>البيان</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />

                <label>الحساب</label>
                <select
                  value={activeBox}
                  onChange={(e) => setActiveBox(e.target.value)}
                >
                  <option value="">اختر الحساب</option>
                  {boxList.map((box) => (
                    <option key={box.id} value={box.id}>
                      {box.name}
                    </option>
                  ))}
                </select>

                <button className="buttonglobal bluebutton">اضافة</button>
              </form>
            </>
          )}
          {/* ========= نموذج ايداع ========= */}
          {operation === "edaa" && (
            <>
              <h4>فورم ايداع</h4>
              <form onSubmit={sendDeposit} className="formcustmor formuser">
                <label>العملية</label>
                <select
                  value={flowType}
                  onChange={(e) =>
                    setFlowType(e.target.value === "صرف" ? "out" : "in")
                  }
                >
                  <option>استلام</option>
                  <option>صرف</option>
                </select>

                <label>رقم الطلب</label>
                <input
                  type="text"
                  value={orderRef}
                  onChange={(e) => setOrderRef(e.target.value)}
                />

                <label>القيمة</label>
                <input
                  type="text"
                  value={depositValue}
                  onChange={(e) => setDepositValue(e.target.value)}
                />

                <label>التاريخ</label>
                <input
                  type="date"
                  value={depositDate}
                  onChange={(e) => setDepositDate(e.target.value)}
                />

                <label>البيان</label>
                <input
                  type="text"
                  value={depositNote}
                  onChange={(e) => setDepositNote(e.target.value)}
                />

                <label>الحساب</label>
                <select
                  value={pickedBox}
                  onChange={(e) => setPickedBox(e.target.value)}
                >
                  <option value="">اختر الحساب</option>
                  {boxArray.map((box) => (
                    <option key={box.id} value={box.id}>
                      {box.name}
                    </option>
                  ))}
                </select>

                <button className="buttonglobal bluebutton">اضافة</button>
              </form>
            </>
          )}
        </div>
      </MainModal>
      {success && <Success />}

      <TableView
        tableId="table-to-print"
        columns={columns}
        data={filteredTransactions.slice((page - 1) * limit, page * limit)}
        page={page}
        total={filteredTransactions.length}
        limit={limit}
        onPageChange={(p) => setPage(p)}
      />
    </div>
  );
};

export default Safe;
