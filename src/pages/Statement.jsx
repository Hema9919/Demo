import "./css/Pages.css";
import { useState, useEffect, useRef } from "react";
import Targetnumbers from "../components/Targetnumbers";
import Operations from "../components/Operations";
import TableView from "./../components/Subcomponents/TableView";
import {
  ShopIcon,
  ClearIcon,
  AccountstatementIcon,
  PrintIcon,
  formatDateTim,
} from "../components/icons/icons";
import Layout from "../components/Layout";

const Statement = () => {
  const [page, setPage] = useState(1);
  const [purchasePage, setPurchasePage] = useState(1);
  const [salesPage, setSalesPage] = useState(1);
  const [debtsPage, setDebtsPage] = useState(1);
  const limit = 10;

  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [clientDetails, setClientDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingClients, setLoadingClients] = useState(false);
  const [filters, setFilters] = useState({
    from: null,
    to: null,
  });

  // refs للطباعة
  const printRef = useRef();

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    const token = localStorage.getItem("token");
    setLoadingClients(true);
    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/client/index",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("فشل في جلب العملاء");
      }

      const result = await response.json();
      if (result.status) {
        setClients(result.data || []);
      } else {
        throw new Error(result.message || "فشل في جلب العملاء");
      }
    } catch (err) {
      console.error("Error fetching clients:", err);
    } finally {
      setLoadingClients(false);
    }
  };

  const fetchClientDetails = async () => {
    if (!selectedClient) {
      alert("يرجى اختيار عميل أولاً");
      return;
    }

    const token = localStorage.getItem("token");
    setLoading(true);

    const params = {};
    if (filters.from) params.from = filters.from;
    if (filters.to) params.to = filters.to;

    try {
      const response = await fetch(
        `https://backendthree.mansourpack.com/api/client/showIndepth/${selectedClient}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(params),
        }
      );

      if (!response.ok) {
        throw new Error("فشل في جلب كشف الحساب");
      }

      const result = await response.json();
      if (result.status) {
        setClientDetails(result);
      } else {
        throw new Error(result.message || "فشل في جلب كشف الحساب");
      }
    } catch (err) {
      console.error("Error fetching client details:", err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFilters = () => {
    setFilters({ from: null, to: null });
    setSelectedClient(null);
    setClientDetails(null);
  };

  const handlePrint = () => {
    const printContent = printRef.current;
    const originalContent = document.body.innerHTML;

    document.body.innerHTML = printContent.innerHTML;
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload();
  };

  // بيانات Target
  const targetData = [
    {
      icon: ShopIcon,
      title: "رصيد أول المدة",
      stats: [
        {
          label: "الرصيد",
          value: clientDetails?.first_operation?.totals?.sales_total || 0,
        },
      ],
    },
    {
      icon: ShopIcon,
      title: "رصيد آخر المدة",
      stats: [
        {
          label: "الرصيد",
          value: clientDetails?.last_operation?.totals?.sales_total || 0,
        },
      ],
    },
  ];

  // إعداد جداول البيانات
  const orderColumns = [
    { label: "#", key: "index" },
    { label: "اسم الصنف", key: "name" },
    { label: "الوحدة", key: "unit" },
    { label: "المخزون", key: "stock" },
    { label: "المخزون المنجز", key: "stock_done" },
    { label: "الوزن المتاح", key: "available_weight" },
    { label: "نسبة الإنجاز%", key: "done_percentage" },
    {
      label: "تاريخ الإنشاء",
      key: "created_at",
      render: (value) => formatDateTim(value),
    },
  ];

  const purchaseColumns = [
    { label: "#", key: "index" },
    { label: "نوع العملية", key: "type" },
    { label: "رقم الإذن", key: "permission_number" },
    {
      label: "التاريخ",
      key: "date",
      render: (value) => formatDateTim(value),
    },
    { label: "الوزن", key: "weight" },
    { label: "الكمية", key: "quantity" },
    { label: "السعر", key: "total_price" },
    { label: "طريقة الدفع", key: "payment_method" },
    { label: "حالة الدفع", key: "payment_status" },
  ];

  const salesColumns = [
    { label: "#", key: "index" },
    { label: "نوع العملية", key: "type" },
    { label: "رقم الإذن", key: "permission_number" },
    {
      label: "التاريخ",
      key: "date",
      render: (value) => formatDateTim(value),
    },
    { label: "الوزن", key: "weight" },
    { label: "الكمية", key: "quantity" },
    { label: "السعر", key: "total_price" },
    { label: "طريقة الدفع", key: "payment_method" },
    { label: "حالة الدفع", key: "payment_status" },
  ];

  const debtsColumns = [
    { label: "#", key: "index" },
    { label: "المبلغ الإجمالي", key: "total_price" },
    { label: "المبلغ المدفوع", key: "paid" },
    { label: "المبلغ المتبقي", key: "remaining" },
    { label: "حالة الدفع", key: "payment_status" },
    {
      label: "تاريخ الإنشاء",
      key: "created_at",
      render: (value) => formatDateTim(value),
    },
  ];

  // تحضير بيانات الجداول مع index
  const ordersData =
    clientDetails?.data?.orderdone?.map((item, index) => ({
      index: index + 1,
      ...item,
    })) || [];

  const purchasesData =
    clientDetails?.data?.purchase?.map((item, index) => ({
      index: index + 1,
      ...item,
    })) || [];

  const salesData =
    clientDetails?.data?.sales?.map((item, index) => ({
      index: index + 1,
      ...item,
    })) || [];

  const debtsData =
    clientDetails?.data?.debts?.map((item, index) => ({
      index: index + 1,
      ...item,
    })) || [];

  return (
    <div>
      <Layout />
      <Operations
        title="كشف حساب"
        icon={<AccountstatementIcon />}
        actions={
          <>
            <button
              style={{ backgroundColor: "#2ecc71" }}
              className="buttonglobal"
              onClick={handlePrint}
              disabled={!clientDetails}
            >
              <PrintIcon />
              طباعة
            </button>
          </>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label htmlFor="client">العميل</label>
                <select
                  id="client"
                  value={selectedClient || ""}
                  onChange={(e) => setSelectedClient(e.target.value)}
                  disabled={loadingClients}
                >
                  <option value="">اختر العميل</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.name} - {client.sort_type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter">
                <label htmlFor="from">من التاريخ</label>
                <input
                  type="month"
                  id="from"
                  value={filters.from || ""}
                  onChange={(e) =>
                    setFilters({ ...filters, from: e.target.value })
                  }
                  placeholder="YYYY-MM"
                />
              </div>

              <div className="filter">
                <label htmlFor="to">الى التاريخ</label>
                <input
                  type="month"
                  id="to"
                  value={filters.to || ""}
                  onChange={(e) =>
                    setFilters({ ...filters, to: e.target.value })
                  }
                  placeholder="YYYY-MM"
                />
              </div>
            </div>

            <div className="SC">
              <button
                style={{ backgroundColor: "#62b7e5" }}
                className="buttonglobal"
                onClick={fetchClientDetails}
                disabled={loading || !selectedClient}
              >
                {loading ? "جاري التحميل..." : "عرض"}
              </button>

              <button
                style={{ backgroundColor: "#62b7e5" }}
                className="operabut"
                onClick={handleClearFilters}
              >
                <ClearIcon />
              </button>
            </div>
          </div>
        }
      />

      {clientDetails && (
        <>
          <Targetnumbers targets={targetData} />

          <div className="Gside flexcol">
            {clientDetails.data && (
              <>
                <h1 className="htitle full">بيانات العميل</h1>
                <div className="clientinfo">
                  <div className="flexrow1">
                    <div className="info-row">
                      <span className="label">الاسم:</span>
                      <span className="value">{clientDetails.data.name}</span>
                    </div>
                    <div className="info-row">
                      <span className="label">النوع:</span>
                      <span className="value">
                        {clientDetails.data.sort_type}
                      </span>
                    </div>
                  </div>
                  <div className="flexrow1">
                    <div className="info-row">
                      <span className="label">الهاتف:</span>
                      <span className="value">{clientDetails.data.phone}</span>
                    </div>
                    <div className="info-row">
                      <span className="label">العنوان:</span>
                      <span className="value">
                        {clientDetails.data.address}
                      </span>
                    </div>
                  </div>
                  <div className="flexrow1">
                    <div className="info-row">
                      <span className="label">إجمالي المبيعات:</span>
                      <span className="value">
                        {clientDetails.data.sales_total}
                      </span>
                    </div>
                    <div className="info-row">
                      <span className="label">إجمالي المشتريات:</span>
                      <span className="value">
                        {clientDetails.data.purchase_total}
                      </span>
                    </div>
                  </div>
                  {clientDetails.data.total_remaining_debt !== 0 && (
                    <div className="info-row">
                      <span className="label">الدين المتبقي:</span>
                      <span className="value debt">
                        {clientDetails.data.total_remaining_debt}
                      </span>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* محتوى الطباعة */}
          <div ref={printRef} style={{ display: "none" }}>
            <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
              <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
                كشف حساب
              </h1>

              {clientDetails.data && (
                <div style={{ marginBottom: "30px" }}>
                  <h3>بيانات العميل</h3>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <tbody>
                      <tr>
                        <td
                          style={{ padding: "5px", border: "1px solid #ddd" }}
                        >
                          <strong>الاسم:</strong>
                        </td>
                        <td
                          style={{ padding: "5px", border: "1px solid #ddd" }}
                        >
                          {clientDetails.data.name}
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{ padding: "5px", border: "1px solid #ddd" }}
                        >
                          <strong>الهاتف:</strong>
                        </td>
                        <td
                          style={{ padding: "5px", border: "1px solid #ddd" }}
                        >
                          {clientDetails.data.phone}
                        </td>
                      </tr>
                      <tr>
                        <td
                          style={{ padding: "5px", border: "1px solid #ddd" }}
                        >
                          <strong>الفترة:</strong>
                        </td>
                        <td
                          style={{ padding: "5px", border: "1px solid #ddd" }}
                        >
                          {clientDetails.period?.from || "بداية"} -{" "}
                          {clientDetails.period?.to || "نهاية"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {ordersData.length > 0 && (
                <div style={{ marginBottom: "30px" }}>
                  <h3>الطلبات المنجزة</h3>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          #
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          اسم الصنف
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          نسبة الإنجاز%
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          تاريخ الإنشاء
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {ordersData.map((order, index) => (
                        <tr key={index}>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {index + 1}
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {order.name}
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {order.done_percentage}%
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {order.created_at}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {salesData.length > 0 && (
                <div style={{ marginBottom: "30px" }}>
                  <h3>عمليات البيع</h3>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          #
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          التاريخ
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          الكمية
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          السعر
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          حالة الدفع
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {salesData.map((sale, index) => (
                        <tr key={index}>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {index + 1}
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {sale.date}
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {sale.quantity}
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {sale.total_price}
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {sale.payment_status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {purchasesData.length > 0 && (
                <div style={{ marginBottom: "30px" }}>
                  <h3>عمليات الشراء</h3>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          #
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          التاريخ
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          الكمية
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          السعر
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          حالة الدفع
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {purchasesData.map((purchase, index) => (
                        <tr key={index}>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {index + 1}
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {purchase.date}
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {purchase.quantity}
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {purchase.total_price}
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {purchase.payment_status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {debtsData.length > 0 && (
                <div style={{ marginBottom: "30px" }}>
                  <h3>الديون</h3>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          #
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          المبلغ الإجمالي
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          المبلغ المدفوع
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          المبلغ المتبقي
                        </th>
                        <th
                          style={{ border: "1px solid #ddd", padding: "8px" }}
                        >
                          حالة الدفع
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {debtsData.map((debt, index) => (
                        <tr key={index}>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {index + 1}
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {debt.total_price}
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {debt.paid}
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {debt.remaining}
                          </td>
                          <td
                            style={{ border: "1px solid #ddd", padding: "8px" }}
                          >
                            {debt.payment_status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div style={{ marginTop: "50px", textAlign: "center" }}>
                <p>تاريخ الطباعة: {new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* عرض الجداول في الصفحة */}
          {ordersData.length > 0 && (
            <>
              <div className="Gside">
                <h3>الطلبات المنجزة</h3>
              </div>
              <TableView
                tableId="orders-table"
                columns={orderColumns}
                data={ordersData.slice((page - 1) * limit, page * limit)}
                page={page}
                total={ordersData.length}
                limit={limit}
                onPageChange={setPage}
              />
            </>
          )}

          {salesData.length > 0 && (
            <>
              <div className="Gside">
                <h3>عمليات البيع</h3>
              </div>
              <TableView
                tableId="sales-table"
                columns={salesColumns}
                data={salesData.slice(
                  (salesPage - 1) * limit,
                  salesPage * limit
                )}
                page={salesPage}
                total={salesData.length}
                limit={limit}
                onPageChange={setSalesPage}
              />
            </>
          )}

          {purchasesData.length > 0 && (
            <>
              <div className="Gside">
                <h3>عمليات الشراء</h3>
              </div>
              <TableView
                tableId="purchases-table"
                columns={purchaseColumns}
                data={purchasesData.slice(
                  (purchasePage - 1) * limit,
                  purchasePage * limit
                )}
                page={purchasePage}
                total={purchasesData.length}
                limit={limit}
                onPageChange={setPurchasePage}
              />
            </>
          )}

          {debtsData.length > 0 && (
            <>
              <div className="Gside">
                <h3>الديون</h3>
              </div>
              <TableView
                tableId="debts-table"
                columns={debtsColumns}
                data={debtsData.slice(
                  (debtsPage - 1) * limit,
                  debtsPage * limit
                )}
                page={debtsPage}
                total={debtsData.length}
                limit={limit}
                onPageChange={setDebtsPage}
              />
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Statement;
