

import "./Buy.css";
import { useState, useEffect } from "react";
import { DetailsItems } from "../icons/icons";
import TableView from "./../Subcomponents/TableView";
import MainModal from "../MainModelP";
import OperationCard from "./OperationCard";

const SalesReturnTable = ({ filterName, filterDate }) => {
  const [viewMode, setViewMode] = useState("table");
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [selectedDetails, setSelectedDetails] = useState([]);
  const [openDetails, setOpenDetails] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const limit = 10;
  const token = localStorage.getItem("token");

  // أعمدة الجدول الرئيسي
  const columns = [
    { label: "رقم العملية", key: "index" },
    { label: "اسم العميل", key: "client_name" },
    { label: "رقم الفاتورة", key: "invoice_id" },
    { label: "الكمية المرتجعة", key: "returned_quantity" },
    { label: "الوزن المرتجع", key: "returned_weight" },
    { label: "المبلغ المرتجع", key: "returned_amount" },
    // { label: "سبب الإرجاع", key: "reason" },
    // { label: "الحالة", key: "status" },
    { label: "تاريخ الإضافة", key: "created_at" },
  ];

  // أعمدة تفاصيل المرتجع
  const detailColumns = [
    { label: "اسم العنصر", key: "item_name" },
    { label: "رقم التصريح", key: "permission_number" },
    { label: "نوع السعر", key: "price_type" },
    { label: "السعر", key: "price" },
    { label: "الكمية الأصلية", key: "original_quantity" },
    { label: "الوزن الأصلي", key: "original_weight" },
    { label: "الكمية المرتجعة", key: "returned_quantity" },
    { label: "الوزن المرتجع", key: "returned_weight" },
    { label: "المبلغ المرتجع", key: "returned_amount" },
  ];

  // جلب البيانات من API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://backendthree.mansourpack.com/api/refund/indexSale",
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
        
        // استخراج البيانات من الاستجابة
        const refundsData = result.data?.data || [];

        // تنسيق البيانات للجدول
        const formattedData = refundsData.map((item, index) => ({
          index: index + 1,
          id: item.id,
          client_name: item.invoice?.client?.name || "غير محدد",
          invoice_id: item.invoice_id,
          returned_quantity: item.returned_quantity,
          returned_weight: item.returned_weight,
          returned_amount: item.returned_amount,
          reason: item.reason,
          status: item.status === "processed" ? "مُعالج" : "معلق",
          created_at: new Date(item.created_at).toLocaleDateString("ar-EG"),
          originalData: item, // حفظ البيانات الأصلية للتفاصيل
        }));

        setTransactions(formattedData);
        setFilteredTransactions(formattedData);
        setError(null);
      } catch (error) {
        console.error("Error fetching refunds:", error);
        setError("فشل في تحميل بيانات المرتجعات. يرجى المحاولة مرة أخرى.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  // تطبيق الفلاتر
  useEffect(() => {
    let filtered = [...transactions];

    if (filterName) {
      filtered = filtered.filter((t) =>
        t.client_name.toLowerCase().includes(filterName.toLowerCase())
      );
    }

    if (filterDate) {
      filtered = filtered.filter((t) =>
        t.created_at.includes(filterDate)
      );
    }

    setFilteredTransactions(filtered);
    setPage(1);
  }, [filterName, filterDate, transactions]);

  // دالة لعرض تفاصيل المرتجع
  const handleShowDetails = (row) => {
    const refundData = row.originalData;
    
    if (refundData) {
      const details = [{
        item_name: refundData.item?.name || "غير محدد",
        permission_number: refundData.sale_operation?.permission_number || "غير محدد",
        price_type: refundData.sale_operation?.price_type || "غير محدد",
        price: refundData.sale_operation?.price || 0,
        original_quantity: refundData.sale_operation?.quantity || 0,
        original_weight: refundData.sale_operation?.weight || 0,
        returned_quantity: refundData.returned_quantity,
        returned_weight: refundData.returned_weight,
        returned_amount: refundData.returned_amount,
        originalRefund: refundData,
      }];

      setSelectedDetails(details);
      setOpenDetails(true);
    }
  };

  // أزرار الإجراءات
//   const actions = [
//     (row) => (
//       <span
//         onClick={() => handleShowDetails(row)}
//         style={{ cursor: "pointer", color: "#007bff" }}
//         title="عرض التفاصيل"
//       >
//         <DetailsItems style={{ color: "#007bff", fontSize: "20px", marginLeft: "5px" }} />
//         عرض التفاصيل
//       </span>
//     ),
//   ];

  const handleToggleView = () => {
    setViewMode(viewMode === "table" ? "card" : "table");
  };

  // عرض حالة التحميل
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>جاري تحميل بيانات المرتجعات...</p>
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
        <h4 style={{ color: "red" }}>مرتجعات المبيعات</h4>
        <div className="table-info">
          <span>إجمالي المرتجعات: {filteredTransactions.length}</span>
        </div>
        {/* <button
          className="buttonglobal bluebutton"
          onClick={handleToggleView}
          style={{ marginBottom: "16px" }}
        >
          {viewMode === "table" ? "عرض كروت" : "عرض جدول"}
        </button> */}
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
        //   actions={actions}
          emptyMessage="لا توجد مرتجعات متاحة"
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
                client_name: row.client_name,
                returned_amount: row.returned_amount,
                returned_quantity: row.returned_quantity,
                returned_weight: row.returned_weight,
              }}
              onShowDetails={() => handleShowDetails(row)}
              isRefund={true}
            />
          ))}
        </div>
      )}

      {/* عرض تفاصيل المرتجع */}
      {/* <MainModal
        isOpen={openDetails}
        onClose={() => {
          setOpenDetails(false);
          setSelectedDetails([]);
        }}
        title="تفاصيل المرتجع"
        size="lg"
      >
        <div className="modal-content">
          {selectedDetails.length > 0 ? (
            <div className="details-container">
              <div className="borderdiv full">
                <TableView
                  tableId="refund-details-table"
                  columns={detailColumns}
                  data={selectedDetails}
                  page={1}
                  total={selectedDetails.length}
                  limit={10}
                  pagination={false}
                  emptyMessage="لا توجد تفاصيل متاحة"
                />
              </div>

              معلومات إضافية
              {selectedDetails[0]?.originalRefund && (
                <div className="additional-info" style={{ marginTop: "20px" }}>
                  <h4>معلومات إضافية:</h4>
                  <div className="info-grid">
                    <div className="info-item">
                      <span className="info-label">رقم العملية:</span>
                      <span className="info-value">
                        {selectedDetails[0].originalRefund.id}
                      </span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">اسم المستخدم:</span>
                      <span className="info-value">
                        {selectedDetails[0].originalRefund.user?.name || "غير محدد"}
                      </span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">تاريخ الإنشاء:</span>
                      <span className="info-value">
                        {new Date(selectedDetails[0].originalRefund.created_at).toLocaleString("ar-EG")}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="no-data">
              <p>لا توجد تفاصيل متاحة</p>
            </div>
          )}
        </div>
      </MainModal> */}
    </div>
  );
};

export default SalesReturnTable;