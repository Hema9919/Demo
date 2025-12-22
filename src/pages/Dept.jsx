import "./css/Pages.css";
import { useState, useEffect } from "react";
import Operations from "./../components/Operations";
import { ClearIcon, Add, CashIcon,formatDateTim} from "../components/icons/icons";
import MainModal from "../components/MainModelP";
import Targetnumbers from "./../components/Targetnumbers";
import { NumberCategoryIcon, EyeeIcon } from "../components/icons/icons";
import TableView from "./../components/Subcomponents/TableView";
import Success from "./../components/Subcomponents/Success";
import DeptCard from "../components/Subcomponents/DeptCard";
import Layout from "../components/Layout";

const Dept = () => {
  /*التحويل بين الكارد والجدول*/
  const [viewMode, setViewMode] = useState("table"); // <-- table أو card
  const handleToggleView = () => {
    setViewMode(viewMode === "table" ? "card" : "table");
  };
  /*سحب التقارير*/
  const [totalDebtsAmount, setTotalDebtsAmount] = useState(0);
  const [totalPaidAmount, setTotalPaidAmount] = useState(0);
  const remainingAmount = totalDebtsAmount - totalPaidAmount;

  const fetchSummary = async () => {
    try {
      const res = await fetch(
        "https://backendthree.mansourpack.com/api/debt-payments/index-dept",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await res.json();

      setTotalDebtsAmount(Number(data.totals.total_debts_amount));
      setTotalPaidAmount(Number(data.totals.total_paid_amount));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);
  const targetData = [
    {
      icon: NumberCategoryIcon,
      title: "المتبقي",
      stats: [{ label: "المبلغ", value: totalDebtsAmount }],
    },
    {
      icon: NumberCategoryIcon,
      title: "إجمالي المسدد",
      stats: [{ label: "المبلغ", value: totalPaidAmount }],
    },
    // {
    //   icon: NumberCategoryIcon,
    //   title: "المتبقي",
    //   stats: [{ label: "المبلغ", value: remainingAmount }],
    // },
  ];

  const token = localStorage.getItem("token");

  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [open3, setOpen3] = useState(false);

  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 10;

  const [clients, setClients] = useState([]);
  const [columns, setColumns] = useState([]);

  const [filters, setFilters] = useState({
    client_name: "",
    payment_method: "",
    payment_status: "",
    created_at: "",
  });

  const [selectedClient, setSelectedClient] = useState("");
  const [totalPrice, setTotalPrice] = useState("");
  const [paid, setPaid] = useState("");
  const [remaining, setRemaining] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [note, setNote] = useState("");
  const [success, setSuccess] = useState(false);

  const [selectedDebt, setSelectedDebt] = useState(null);
  const [selectedDebtDetails, setSelectedDebtDetails] = useState(null);
  const [amount, setAmount] = useState("");

  // ---------- Fetch Clients ----------
  const fetchClients = async () => {
    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/client/index",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );
      const data = await response.json();
      setClients(data.data || []);
    } catch (err) {
      console.error("Error loading clients", err);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  // ---------- Update Columns ----------
  useEffect(() => {
    const cols = [
      { label: "#", key: "index" },
      { label: "اسم العميل", key: "client_name" },
      { label: "القيمة", key: "total_price" },
      { label: "الطريقة", key: "last_payment_method" },
      // { label: "البيان", key: "note_preview" },
      { label: "التاريخ", key: "created_at" },
      {
        label: "نوع العملية",
        key: "payment_status_display",
        render: (value, row) => {
          const status = row.payment_status;
          const displayText =
            status === "done"
              ? "تم"
              : status === "partial"
              ? "مديونية"
              : status;
          return (
            <span
              style={{
                padding: "5px 10px",
                borderRadius: "8px",
                background:
                  status === "done"
                    ? "#28a745"
                    : status === "partial"
                    ? "#dc3545"
                    : "#6c757d",
                color: "white",
                fontWeight: "bold",
              }}
            >
              {displayText}
            </span>
          );
        },
      },
    ];
    setColumns(cols);
    fetchSummary();
  }, []);

  // ---------- Fetch Users / Payments ----------
  const fetchData = async () => {
    try {
      const res = await fetch(
        "https://backendthree.mansourpack.com/api/debt-payments/index-dept",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      if (data.status) {
        // تحويل البيانات لتتناسب مع الجدول
        const updatedData = data.data.map((item, index) => {
          let notePreview = item.note;
          if (item.note && item.note.startsWith("{")) {
            try {
              const parsedNote = JSON.parse(item.note);
              notePreview = parsedNote.sale_items ? "فاتورة مبيعات" : item.note;
            } catch (e) {
              notePreview = item.note;
            }
          }

          return {
            ...item,
            index: index + 1,
            client_name: item.client?.name || "غير معروف",
            client_id: item.client_id,
            total_price: `${parseFloat(item.total_price).toFixed(2)} جنيه`,
            paid: `${parseFloat(item.paid).toFixed(2)} جنيه`,
            remaining: `${parseFloat(item.remaining).toFixed(2)} جنيه`,
            last_payment_method:
              item.payments && item.payments.length > 0
                ? item.payments[item.payments.length - 1].payment_method ===
                  "cash"
                  ? "نقدي"
                  : item.payments[item.payments.length - 1].payment_method ===
                    "deposit"
                  ? "ايداع"
                  : item.payments[item.payments.length - 1].payment_method ===
                    "cheque"
                  ? "شيك"
                  : item.payments[item.payments.length - 1].payment_method
                : "لا يوجد",
            note_preview: notePreview,
            payment_status_display:
              item.payment_status === "done" ? "تم" : "مديونية",
            created_at: formatDateTim(item.created_at),
            payments: item.payments || [],
          };
        });

        setUsers(updatedData);
        setFilteredUsers(updatedData);
      }
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ---------- Filtering ----------
  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);

    const filtered = users.filter((item) => {
      const clientNameMatch = item.client_name
        .toLowerCase()
        .includes(newFilters.client_name.toLowerCase());
      const methodMatch = item.last_payment_method
        .toLowerCase()
        .includes(newFilters.payment_method.toLowerCase());
      const statusMatch = item.payment_status
        .toLowerCase()
        .includes(newFilters.payment_status.toLowerCase());
      const dateMatch = item.created_at.includes(newFilters.created_at);

      return clientNameMatch && methodMatch && statusMatch && dateMatch;
    });

    setFilteredUsers(filtered);
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({
      client_name: "",
      payment_method: "",
      payment_status: "",
      created_at: "",
    });
    setFilteredUsers(users);
  };

  // ---------- Calculate Remaining ----------
  useEffect(() => {
    if (totalPrice && paid) {
      const remainingValue = Number(totalPrice) - Number(paid);
      setRemaining(remainingValue.toFixed(2));
    } else if (totalPrice) {
      setRemaining(totalPrice);
    }
  }, [totalPrice, paid]);

  // ---------- Submit Add Debt ----------
  const handleSubmit = async () => {
    if (!selectedClient || !totalPrice || !paid)
      return alert("من فضلك املأ البيانات المطلوبة");

    const remainingValue = Number(totalPrice) - Number(paid);
    const payment_status = remainingValue <= 0 ? "done" : "partial";

    const formData = {
      client_id: Number(selectedClient),
      total_price: Number(totalPrice),
      paid: Number(paid),
      remaining: remainingValue,
      payment_status,
      note: note || "",
      payment_method: paymentMethod || "cash",
    };

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/debt-payments/store-dept",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        fetchData();
        setSuccess(true);
        setOpen(false);
        resetForm();
        fetchSummary();

        setTimeout(() => setSuccess(false), 3000);
      } else {
        alert("لم يتم الحفظ - تأكد من البيانات");
      }
    } catch (err) {
      console.error("Submit Error:", err);
      alert("حدث خطأ أثناء الحفظ");
    }
  };

  // ---------- Submit Payment ----------
  const handlePaymentSubmit = async () => {
    if (!selectedDebt || !amount || !paymentMethod)
      return alert("من فضلك املأ جميع البيانات المطلوبة");

    const formData = {
      debt_id: selectedDebt,
      amount: Number(amount),
      payment_method: paymentMethod,
      note: note || "سداد إضافي",
    };

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/debt-payments/store",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();
      if (response.ok && data.status) {
        setOpen2(false);
        resetPaymentForm();
        fetchData();
        fetchSummary();

        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        alert("لم يتم السداد - تحقق من البيانات");
      }
    } catch (err) {
      console.error("Payment Error:", err);
      alert("حدث خطأ أثناء السداد");
    }
  };

  // ---------- Reset Forms ----------
  const resetForm = () => {
    setSelectedClient("");
    setTotalPrice("");
    setPaid("");
    setRemaining("");
    setPaymentMethod("");
    setNote("");
  };

  const resetPaymentForm = () => {
    setSelectedDebt(null);
    setAmount("");
    setPaymentMethod("");
    setNote("");
  };

  // ---------- View Debt Details ----------
  const handleViewDetails = (row) => {
    setSelectedDebtDetails(row);
    setOpen3(true);
  };

  // // ---------- Process Note for Display ----------
  // const processNoteForDisplay = (note) => {
  //   if (!note) return "لا يوجد";

  //   if (note.startsWith("{")) {
  //     try {
  //       const parsed = JSON.parse(note);
  //       if (parsed.sale_items) {
  //         return (
  //           <div>
  //             <strong>فاتورة مبيعات:</strong>
  //             <ul>
  //               {parsed.sale_items.map((item, idx) => (
  //                 <li key={idx}>
  //                   نوع: {item.type === "cutting" ? "قص" : "تغليف"} - الوزن:{" "}
  //                   {item.total_weight} - السعر: {item.total_price} جنيه
  //                 </li>
  //               ))}
  //             </ul>
  //           </div>
  //         );
  //       }
  //       return JSON.stringify(parsed, null, 2);
  //     } catch (e) {
  //       return note;
  //     }
  //   }
  //   return note;
  // };

  // // ---------- Get Client for Debt ----------
  // const getClientForDebt = (debtId) => {
  //   const debt = users.find((d) => d.id === debtId);
  //   return debt ? debt.client_id : "";
  // };

  // ---------- Columns Actions ----------
  const actions = [
    (row) => (
      <span onClick={() => handleViewDetails(row)}>
        <EyeeIcon style={{ cursor: "pointer", color: "#007bff" }} />
      </span>
    ),
    (row) =>
      row.payment_status === "partial" && (
        <button
          className="buttonglobal bluebutton"
          onClick={() => {
            setSelectedDebt(row.id);
            setOpen2(true);
          }}
        >
          سدد
        </button>
      ),
  ];

  return (
    <div>
      <Layout />
      <Targetnumbers targets={targetData} />
      <Operations
        tableData={filteredUsers.slice((page - 1) * limit, page * limit)}
        columns={columns}
        title="قائمة السداد والمديونية"
        icon={<CashIcon />}
        actions={
          <>
            <button
              className="buttonglobal bluebutton"
              onClick={() => setOpen(true)}
            >
              إضافة مديونية
            </button>
            <button className="buttonglobal banfseg" onClick={handleToggleView}>
              {viewMode === "table" ? "عرض كروت" : "عرض جدول"}
            </button>
          </>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label>اسم العميل</label>
                <input
                  type="text"
                  value={filters.client_name}
                  onChange={(e) =>
                    handleFilterChange("client_name", e.target.value)
                  }
                  placeholder="ابحث باسم العميل"
                />
              </div>
              <div className="filter">
                <label>الطريقة</label>
                <select
                  value={filters.payment_method}
                  onChange={(e) =>
                    handleFilterChange("payment_method", e.target.value)
                  }
                >
                  <option value="">الكل</option>
                  <option value="نقدي">نقدي</option>
                  <option value="ايداع">ايداع</option>
                  <option value="شيك">شيك</option>
                </select>
              </div>
              <div className="filter">
                <label>نوع العملية</label>
                <select
                  value={filters.payment_status}
                  onChange={(e) =>
                    handleFilterChange("payment_status", e.target.value)
                  }
                >
                  <option value="">الكل</option>
                  <option value="done">تم السداد</option>
                  <option value="partial">مديونية</option>
                </select>
              </div>
              <div className="filter">
                <label>التاريخ</label>
                <input
                  type="date"
                  value={filters.created_at}
                  onChange={(e) =>
                    handleFilterChange("created_at", e.target.value)
                  }
                />
              </div>
            </div>
            <div className="SC">
              <button
                className="operabut"
                style={{ backgroundColor: "#62b7e5" }}
                onClick={clearFilters}
              >
                <ClearIcon />
              </button>
            </div>
          </div>
        }
      />

      {/* مودال إضافة مديونية */}
      <MainModal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          resetForm();
        }}
        title="إضافة مديونية جديدة"
        icon={<Add />}
      >
        <div className="flexrow">
          <div className="borderdiv full">
            <form
              className="formcustmor formuser"
              onSubmit={(e) => e.preventDefault()}
            >
              <label>اختر عميل</label>
              <select
                value={selectedClient}
                onChange={(e) => setSelectedClient(e.target.value)}
              >
                <option value="">اختر عميل</option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.name} - {client.phone}
                  </option>
                ))}
              </select>

              <label>اجمالي المبلغ</label>
              <input
                type="number"
                value={totalPrice}
                onChange={(e) => setTotalPrice(e.target.value)}
                placeholder="أدخل المبلغ الإجمالي"
              />

              <label>المدفوع</label>
              <input
                type="number"
                value={paid}
                onChange={(e) => setPaid(e.target.value)}
                placeholder="أدخل المبلغ المدفوع"
              />

              <label>المتبقي</label>
              <input
                type="number"
                value={remaining}
                readOnly
                style={{ backgroundColor: "#f5f5f5" }}
              />

              <label>طريقة الدفع</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="">اختر طريقة الدفع</option>
                <option value="deposit">ايداع</option>
                <option value="cash">نقدي</option>
                <option value="cheque">شيك</option>
              </select>

              <label>ملاحظات</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="أدخل أي ملاحظات"
                rows="3"
              />
            </form>
            <div className="save">

            <button className="buttonglobal bluebutton" onClick={handleSubmit}>
              اضافة
            </button>
            </div>
          </div>
        </div>
      </MainModal>

      {/* مودال سداد */}
      <MainModal
        isOpen={open2}
        onClose={() => {
          setOpen2(false);
          resetPaymentForm();
        }}
        title="سداد مديونية"
        icon={<Add />}
      >
        <div className="flexrow">
          <div className="borderdiv full">
            <form
              className="formcustmor formuser"
              onSubmit={(e) => e.preventDefault()}
            >
              <label>العملية المحددة</label>
              <input
                type="text"
                value={selectedDebt ? `عملية رقم ${selectedDebt}` : ""}
                readOnly
                style={{ backgroundColor: "#f5f5f5" }}
              />

              <label>المبلغ المراد سداده</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="أدخل المبلغ"
                min="0"
                step="0.01"
              />

              <label>طريقة الدفع</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="">اختر طريقة الدفع</option>
                <option value="deposit">ايداع</option>
                <option value="cash">نقدي</option>
                <option value="cheque">شيك</option>
              </select>

              <label>ملاحظات</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="ملاحظات حول السداد"
                rows="3"
              />
            </form>
            <div className="save">

            <button
              className="buttonglobal bluebutton"
              onClick={handlePaymentSubmit}
            >
              تأكيد السداد
            </button>
            </div>
          </div>
        </div>
      </MainModal>

      {/* مودال عرض التفاصيل */}
      <MainModal
        isOpen={open3}
        onClose={() => setOpen3(false)}
        title="تفاصيل العملية"
        icon={<Add />}
      >
        {selectedDebtDetails && (
          <>
            <div className="flexrow">
              <div className="borderdiv full">
                <div className="debt-details flexcol">
                  <div className="htitle">معلومات العميل:</div>
                  <span>
                    <strong>الاسم:</strong> {selectedDebtDetails.client_name}
                  </span>
                  <span>
                    <strong>الهاتف:</strong> {selectedDebtDetails.client?.phone}
                  </span>
                  <span>
                    <strong>العنوان:</strong>{" "}
                    {selectedDebtDetails.client?.address}
                  </span>

                  <div className="htitle">معلومات العملية:</div>
                  <span>
                    <strong>رقم العملية:</strong> {selectedDebtDetails.id}
                  </span>
                  <span>
                    <strong>إجمالي المبلغ:</strong>{" "}
                    {selectedDebtDetails.total_price}
                  </span>
                  <span>
                    <strong>المدفوع:</strong> {selectedDebtDetails.paid}
                  </span>
                  <span>
                    <strong>المتبقي:</strong> {selectedDebtDetails.remaining}
                  </span>
                  <span>
                    <strong>الحالة:</strong>{" "}
                    {selectedDebtDetails.payment_status_display}
                  </span>
                  <span>
                    <strong>التاريخ:</strong> {selectedDebtDetails.created_at}
                  </span>
                  <span>
                    <strong>طريقة الدفع الأخيرة:</strong>{" "}
                    {selectedDebtDetails.last_payment_method}
                  </span>

                  {/* <h4>البيان:</h4>
                  <div className="note-display">
                    {processNoteForDisplay(selectedDebtDetails.note)}
                  </div> */}

                  {selectedDebtDetails.payments &&
                    selectedDebtDetails.payments.length > 0 && (
                      <>
                        <div className="htitle">المدفوعات السابقة:</div>
                        <table className="payments-table">
                          <thead>
                            <tr>
                              <th>المبلغ</th>
                              <th>الطريقة</th>
                              <th>التاريخ</th>
                            </tr>
                          </thead>
                          <tbody>
                            {selectedDebtDetails.payments.map((payment) => (
                              <tr key={payment.id}>
                                <td>{payment.amount} جنيه</td>
                                <td>
                                  {payment.payment_method === "cash"
                                    ? "نقدي"
                                    : payment.payment_method === "deposit"
                                    ? "ايداع"
                                    : payment.payment_method === "cheque"
                                    ? "شيك"
                                    : payment.payment_method}
                                </td>
                                <td>
                                  {formatDateTim(payment.created_at)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </>
                    )}
                </div>
              </div>
            </div>
          </>
        )}
      </MainModal>

      {/* ================== TABLE VIEW ================== */}
      {viewMode === "table" && (
        <TableView
          tableId="table-to-print"
          columns={columns}
          data={filteredUsers.slice((page - 1) * limit, page * limit)}
          page={page}
          total={filteredUsers.length}
          limit={limit}
          onPageChange={(p) => setPage(p)}
          actions={actions}
        />
      )}

      {/* ================== CARD VIEW ================== */}
      {viewMode === "card" && (
        <div className="Gside gridrow">
          {filteredUsers.map((item) => (
            <DeptCard key={item.id} data={item} actions={actions} />
          ))}
        </div>
      )}

      {success && <Success />}
    </div>
  );
};

export default Dept;
