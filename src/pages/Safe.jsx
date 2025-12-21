import "./css/Pages.css";
import SafeCard from "../components/Subcomponents/SafeCard";
import { useState, useEffect } from "react";
import SideBar from "./../components/SideBar";
import NavNotification from "./../components/NavNotification";
import Operations from "./../components/Operations";
import {
  ClearIcon,
  Add,
  CashIcon,
  ShopIcon,
  NumberCategoryIcon,
  formatDateTim,
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
import Targetnumbers from "./../components/Targetnumbers";
import Success from "./../components/Subcomponents/Success";
import TableView from "./../components/Subcomponents/TableView";
import Layout from "../components/Layout";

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
        "https://backendthree.mansourpack.com/api/report-financial/index",
        {
          method: "POST", // 👈 مهم جدًا
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
          body: JSON.stringify({
            // لو فيه فلاتر (اختياري)
            from: null,
            to: null,
            cash_box_id: null,
          }),
        }
      );

      if (!res.ok) {
        console.error("HTTP ERROR:", res.status);
        return;
      }

      const data = await res.json();
      console.log("API RESPONSE 👉", data);

      if (!data?.status) return;

      const breakdown = data.overall.breakdown;

      setTargetData([
        {
          icon: ShopIcon,
          title: "النقدية",
          stats: [
            { label: "استلام", value: breakdown.cash.in },
            { label: "صرف", value: breakdown.cash.out },
          ],
        },
        {
          icon: ShopIcon,
          title: "الشيكات",
          stats: [
            { label: "استلام", value: breakdown.cheque.in },
            { label: "صرف", value: breakdown.cheque.out },
          ],
        },
        {
          icon: ShopIcon,
          title: "الإيداع",
          stats: [
            { label: "استلام", value: breakdown.deposit.in },
            { label: "صرف", value: breakdown.deposit.out },
          ],
        },
        {
          icon: NumberCategoryIcon,
          title: "حساب المصنع",
          stats: [
            { label: "إجمالي داخل", value: data.overall.total_in },
            { label: "إجمالي خارج", value: data.overall.total_out },
            {
              label: "الرصيد الحالي",
              value: data.overall.total_current_balance,
            },
          ],
        },
      ]);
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
    fetch("https://backendthree.mansourpack.com/api/cash-box/index", {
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
        "https://backendthree.mansourpack.com/api/cheque/store",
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
      fetchTableData();
      fetchData();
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
    fetch("https://backendthree.mansourpack.com/api/cash-box/index", {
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
        "https://backendthree.mansourpack.com/api/cash/store",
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
      fetchTableData();
      fetchData();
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
    fetch("https://backendthree.mansourpack.com/api/cash-box/index", {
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
        "https://backendthree.mansourpack.com/api/deposit/store",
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
      fetchTableData();
      fetchData();
    } catch (err) {
      console.error(err);
      alert("حدث خطأ أثناء إضافة الإيداع");
    }
  };

  const [activeTable, setActiveTable] = useState("deposit");
  // القيم: deposit | cash | cheque

  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);

  /*جميع الجداول*/
  const fetchTableData = async (type) => {
    let url = "";

    if (type === "deposit") url = "/api/deposit/index";
    if (type === "cash") url = "/api/cash/index";
    if (type === "cheque") url = "/api/cheque/index";

    try {
      const res = await fetch(`https://backendthree.mansourpack.com${url}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (!data.status) return;

      const formatted = data.data.map((item, index) => {
        const baseRow = {
          index: index + 1,
          id: item.id,
          operation_type: item.operation_type === "out" ? "صرف" : "استلام",
          amount: item.amount,
          description: item.description,
          // created_at: new Date(item.created_at).toLocaleDateString("ar-EG"),
          created_at: formatDateTim(item.created_at),
        };

        // ====== إيداع ======
        if (type === "deposit") {
          return {
            ...baseRow,
            order_number: item.order_number || "-",
          };
        }

        // ====== نقدية ======
        if (type === "cash") {
          return baseRow;
        }

        // ====== شيكات ======
        if (type === "cheque") {
          return {
            ...baseRow,
            cheque_number: item.cheque_number || "-",
            bank_name: item.bank_name || "-",
          };
        }

        return baseRow;
      });

      setTransactions(formatted);
      setFilteredTransactions(formatted);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  const columnsDeposit = [
    { label: "#", key: "index" },
    { label: "نوع العملية", key: "operation_type" },
    { label: "الكمية", key: "amount" },
    { label: "رقم الطلب", key: "order_number" },
    { label: "البيان", key: "description" },
    { label: "تاريخ الإضافة", key: "created_at" },
  ];

  const columnsCash = [
    { label: "#", key: "index" },
    { label: "نوع العملية", key: "operation_type" },
    { label: "الكمية", key: "amount" },
    { label: "البيان", key: "description" },
    { label: "تاريخ الإضافة", key: "created_at" },
  ];

  const columnsCheque = [
    { label: "#", key: "index" },
    { label: "نوع العملية", key: "operation_type" },
    { label: "الكمية", key: "amount" },
    { label: "رقم الشيك", key: "cheque_number" },
    { label: "اسم البنك", key: "bank_name" },
    { label: "البيان", key: "description" },
    { label: "تاريخ الإضافة", key: "created_at" },
  ];

  useEffect(() => {
    fetchTableData();
  }, []);

  // فلاتر مختلفة عن اللي قبلها
  const [trxFilters, setTrxFilters] = useState({
    type: "",
    amount: "",
    date: "",
  });

  /*فلتر*/
  // FILTERS
  const [page, setPage] = useState(1);
  const limit = 10;
  // ======== Filters ========
  useEffect(() => {
    const result = transactions.filter((trx) => {
      const matchType = trxFilters.type
        ? trx.operation_type.includes(trxFilters.type)
        : true;

      const matchOrder = trxFilters.order
        ? trx.order_number.includes(trxFilters.order)
        : true;

      const matchDate = trxFilters.date
        ? trx.created_at.startsWith(trxFilters.date)
        : true;

      return matchType && matchOrder && matchDate;
    });

    setFilteredTransactions(result);
  }, [trxFilters, transactions]);

  const clearFilters = () => {
    setTrxFilters({ type: "", order: "", date: "" });
  };
  /*التحويل بين الكارد والجدول*/
  const [viewMode, setViewMode] = useState("table"); // <-- table أو card
  const handleToggleView = () => {
    setViewMode(viewMode === "table" ? "card" : "table");
  };
  const allColumns = [...columnsDeposit, ...columnsCash, ...columnsCheque];
  return (
    <div>
      <Layout />
      <Targetnumbers targets={targetData} />
      <Operations
        tableData={transactions.slice((page - 1) * limit, page * limit)}
        columns={allColumns}
        title="الخزنة"
        icon={<CashIcon />}
        actions={
          <>
            <div className="towbuuton">
              <button
                className="buttonglobal orange"
                onClick={() => {
                  setActiveTable("deposit");
                  fetchTableData("deposit");
                }}
              >
                ايداع
              </button>

              <button
                className="buttonglobal redc"
                onClick={() => {
                  setActiveTable("cash");
                  fetchTableData("cash");
                }}
              >
                نقدية
              </button>
            </div>
            <div className="towbuuton">
              <button
                className="buttonglobal yellow"
                onClick={() => {
                  setActiveTable("cheque");
                  fetchTableData("cheque");
                }}
              >
                شيكات
              </button>

              <button
                className="buttonglobal bluebutton"
                onClick={() => setOpen(true)}
              >
                إضافة جديد
              </button>
            </div>
            <button className="buttonglobal banfseg" onClick={handleToggleView}>
              {viewMode === "table" ? "عرض كروت" : "عرض جدول"}
            </button>
          </>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label>نوع العملية</label>
                <input
                  type="text"
                  placeholder="ابحث"
                  value={trxFilters.type}
                  onChange={(e) =>
                    setTrxFilters({ ...trxFilters, type: e.target.value })
                  }
                />
              </div>

              {/* <div className="filter">
                <label>رقم الطلب</label>
                <input
                  type="text"
                  placeholder="ابحث"
                  value={trxFilters.order}
                  onChange={(e) =>
                    setTrxFilters({ ...trxFilters, order: e.target.value })
                  }
                />
              </div> */}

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
                  // value={transKind}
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
                  type="number"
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
                  // value={flowType}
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
                  type="number"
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

      {/* ================== TABLE VIEW ================== */}
      {viewMode === "table" && activeTable === "deposit" && (
        <>
        
        <div className="Gside">
        <h3>ايداع</h3>
      </div>
      <TableView
        tableId="table-to-print"
        columns={columnsDeposit}
        data={filteredTransactions.slice((page - 1) * limit, page * limit)}
        page={page}
        total={filteredTransactions.length}
        limit={limit}
        onPageChange={setPage}
      />
        </>
      )}

      {viewMode === "table" && activeTable === "cash" && (
        <>
        
        <div className="Gside">
          <h3>نقدية</h3>
        </div>
        <TableView
          tableId="table-to-print"
          columns={columnsCash}
          data={filteredTransactions.slice((page - 1) * limit, page * limit)}
          page={page}
          total={filteredTransactions.length}
          limit={limit}
          onPageChange={setPage}
        />
        </>
      )}

      {viewMode === "table" && activeTable === "cheque" && (
        <>
        
        <div className="Gside">
      <h3>شيكات</h3>
    </div>
    <TableView
      tableId="table-to-print"
      columns={columnsCheque}
      data={filteredTransactions.slice((page - 1) * limit, page * limit)}
      page={page}
      total={filteredTransactions.length}
      limit={limit}
      onPageChange={setPage}
    />
        </>
      )}

      {/* ================== CARD VIEW ================== */}
      {viewMode === "card" && (
        <div className="Gside gridrow">
          {filteredTransactions.map((item) => (
            <SafeCard key={item.id} data={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Safe;
