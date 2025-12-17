import "./Buy.css";
import { useState, useEffect } from "react";
import { DetailsItems } from "../icons/icons";
import TableView from "./../Subcomponents/TableView";
import MainModal from "../MainModelP";
import OperationCard from "./OperationCard";

const SellTable = ({ filterName, filterDate }) => {
  const [open, setOpen] = useState(false);
  const [viewMode, setViewMode] = useState("table"); // <-- table أو card

  const token = localStorage.getItem("token");

  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [selectedPurchaseDetails, setSelectedPurchaseDetails] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 10;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // أعمدة الجدول الرئيسي
  const columns = [
    { label: "رقم العملية", key: "index" },
    { label: "اسم العميل", key: "name" },
    { label: "السعر قبل الخصم", key: "total_before_discount" },
    { label: "الخصم", key: "total_discount" },
    { label: "السعر بعد الخصم", key: "total_after_discount" },
    { label: "المدفوع", key: "paid" },
    { label: "متبقي", key: "remaining" },
    { label: "حالة الدفع", key: "payment_status" },
    { label: "طريقة الدفع", key: "payment_method" },
    { label: "تاريخ الإضافة", key: "date" },
  ];

  // أعمدة جدول التفاصيل
  const columns2 = [
    { label: "رقم العملية", key: "index" },
    { label: "اسم العنصر", key: "name" },
    { label: "الحالة", key: "status" },
    { label: "الوحدة", key: "unit" },
    { label: "المخزون", key: "stock" },
    { label: "الحد الأدنى للمخزون", key: "min_stock" },
    { label: "الوزن المتاح", key: "available_weight" },
    { label: "المخزون غير المتاح", key: "unavailable_stock" },
    { label: "الوزن غير المتاح", key: "unavailable_weight" },
    { label: "الحد الأدنى للوزن المتاح", key: "min_available_weight" },
    { label: "تاريخ الإضافة", key: "created_at" },
  ];

  /*فلتر*/
  useEffect(() => {
    let filtered = [...transactions];

    if (filterName) {
      filtered = filtered.filter((t) =>
        t.name.toLowerCase().includes(filterName.toLowerCase())
      );
    }

    if (filterDate) {
      filtered = filtered.filter(
        (t) => t.date.includes(filterDate) // إذا التاريخ مخزن كـ string
      );
    }

    setFilteredTransactions(filtered);
    setPage(1); // للرجوع للصفحة الأولى بعد الفلترة
  }, [filterName, filterDate, transactions]);

  // جلب البيانات من API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "https://backendthree.mansourpack.com/api/sale/index",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();

        const purchases = result.data || []; // حسب اسم المفتاح في الـ API

        const formattedData = purchases.map((item, index) => ({
          index: index + 1,
          id: item.id,
          name: item.client?.name || "غير محدد",
          total_before_discount: item.total_before_discount,
          total_discount: item.total_discount,
          total_after_discount: item.total_after_discount,
          paid: item.paid,
          remaining: item.remaining,
          payment_status: item.payment_status,
          payment_method: item.payment_method,
          date: item.date,
          originalData: item,
        }));

        setTransactions(formattedData);
        setFilteredTransactions(formattedData);
        setError(null);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError("فشل في تحميل البيانات. يرجى المحاولة مرة أخرى.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  // دالة لعرض تفاصيل المشتريات
  const handleShowDetails = (transactionData) => {
    if (transactionData.sales && transactionData.sales.length > 0) {
      const formattedDetails = transactionData.sales.map((sale, index) => ({
        index: index + 1,
        name: sale.item?.name || "غير محدد",
        status: sale.item?.status || "غير محدد",
        unit: sale.item?.unit || "-",
        stock: sale.item?.stock || 0,
        min_stock: sale.item?.min_stock || 0,
        available_weight: sale.item?.available_weight || "0.00",
        unavailable_stock: sale.item?.unavailable_stock || 0,
        unavailable_weight: sale.item?.unavailable_weight || "0.00",
        min_available_weight: sale.item?.min_available_weight || "0.00",
        created_at: sale.created_at
          ? new Date(sale.created_at).toLocaleDateString("ar-EG")
          : "غير محدد",
        originalSale: sale,
      }));

      setSelectedPurchaseDetails(formattedDetails);
      setOpen(true);
    }
  };

  // أزرار الإجراءات للجدول الرئيسي
  const actions = [
    (row) => (
      <span
        onClick={() => handleShowDetails(row)}
        style={{ cursor: "pointer" }}
        title="عرض التفاصيل"
      >
        <DetailsItems style={{ color: "#007bff", fontSize: "20px" }} /> عرض
        تفاصيل الاصناف
      </span>
    ),
  ];

  // حساب عدد الصفحات
  const totalPages = Math.ceil(filteredTransactions.length / limit);

  const handleToggleView = () => {
    setViewMode(viewMode === "table" ? "card" : "table");
  };
  // عرض حالة التحميل
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>جاري تحميل البيانات...</p>
      </div>
    );
  }

  // عرض حالة الخطأ
  if (error) {
    return (
      <div className="error-container">
        <p style={{ color: "red" }}>{error}</p>
        <button onClick={() => window.location.reload()} className="retry-btn">
          إعادة المحاولة
        </button>
      </div>
    );
  }

  return (
    <div className="buy-table-container">
      <div className="table-header Gside flexcol">
        <h4 style={{ color: "red" }}>المبيعات</h4>
        <div className="table-info">
          <span>إجمالي المبيعات: {filteredTransactions.length}</span>
        </div>
        <button
          className="buttonglobal bluebutton"
          onClick={handleToggleView}
          style={{ marginBottom: "16px" }}
        >
          {viewMode === "table" ? "عرض كروت" : "عرض جدول"}
        </button>
      </div>

      {/* عرض الجدول */}
      {viewMode === "table" && (
        <TableView
          tableId="table-to-print"
          columns={columns}
          data={filteredTransactions.slice((page - 1) * limit, page * limit)}
          page={page}
          total={filteredTransactions.length}
          limit={limit}
          onPageChange={(p) => setPage(p)}
          actions={actions}
          emptyMessage="لا توجد بيانات متاحة"
        />
      )}

      {/* عرض الكروت */}
      {viewMode === "card" && (
        <div className="Gside">
          {filteredTransactions.map((row, index) => (
            <OperationCard
              key={index}
              data={{
                ...row.originalData,
                items_count: row.originalData.sales?.length, // بدل purchases
                total_weight: row.originalData.total_weight,
              }}
              onShowDetails={handleShowDetails}
            />
          ))}
        </div>
      )}

      {/* عرض تفاصيل الاصناف */}
      <MainModal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setSelectedPurchaseDetails([]);
        }}
        title="تفاصيل الاصناف"
        size="xl"
      >
        <div className="modal-content">
          <div className="divider"></div>

          {selectedPurchaseDetails.length > 0 ? (
            <div className="details-container">
              <div className="borderdiv full">
                <TableView
                  tableId="purchase-details-table"
                  columns={columns2}
                  data={selectedPurchaseDetails}
                  page={1}
                  total={selectedPurchaseDetails.length}
                  limit={10}
                  onPageChange={(p) => setPage(p)}
                  pagination={selectedPurchaseDetails.length > 10}
                />
              </div>

              {/* معلومات إضافية */}
              <div className="additional-info">
                <h4>معلومات إضافية:</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">عدد الأصناف:</span>
                    <span className="info-value">
                      {selectedPurchaseDetails.length}
                    </span>
                  </div>
                  {selectedPurchaseDetails[0]?.originalPurchase && (
                    <>
                      <div className="info-item">
                        <span className="info-label">رقم التصريح:</span>
                        <span className="info-value">
                          {selectedPurchaseDetails[0].originalPurchase
                            .permission_number || "غير محدد"}
                        </span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">الوزن الإجمالي:</span>
                        <span className="info-value">
                          {selectedPurchaseDetails[0].originalPurchase
                            .total_weight || "0.00"}{" "}
                          كجم
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="no-data">
              <p>لا توجد تفاصيل متاحة</p>
            </div>
          )}
        </div>
      </MainModal>
    </div>
  );
};

export default SellTable;
