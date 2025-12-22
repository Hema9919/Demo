import "./Buy.css";
import { useState, useEffect } from "react";
import { DetailsItems, PrintIcon2, ReturnedIcon } from "../icons/icons";
import TableView from "./../Subcomponents/TableView";
import MainModal from "../MainModelP";
import OperationCard from "./OperationCard";
import Invoice from "../Subcomponents/Invoice";

const SellTable = ({ filterName, filterDate }) => {
  const [open, setOpen] = useState(false);
  const [openM, setOpenM] = useState(false);

  const [viewMode, setViewMode] = useState("table"); // <-- table أو card

  const token = localStorage.getItem("token");

  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [selectedPurchaseDetails, setSelectedPurchaseDetails] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 10;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedRowForRefund, setSelectedRowForRefund] = useState(null);
  const [isRefunded, setIsRefunded] = useState(false);
  const [refundLoading, setRefundLoading] = useState(false);
  const [printInvoice, setPrintInvoice] = useState(false);
  const [printDate, setPrintDate] = useState("");
  const [selectedTransactionForPrint, setSelectedTransactionForPrint] =
    useState(null); // <-- أضف ه
  // States جديدة للمرتجع الجزئي
  const [partialRefundItems, setPartialRefundItems] = useState([]);
  const [tempPartialRefunds, setTempPartialRefunds] = useState([]);
  const [refundPaid, setRefundPaid] = useState(0); // حقل المدفوع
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
    { label: "#", key: "index" },
    { label: "اسم العنصر", key: "name" },
    { label: "رقم الإذن", key: "permission_number" },
    { label: "الضريبة", key: "tax" },
    // { label: "المقاس", key: "size" },
    { label: "نوع السعر", key: "price_type" },
    { label: "السعر", key: "price" },
    { label: "السعر حسب النوع", key: "price_based_on_type" },
    { label: "الوزن", key: "weight" },
    { label: "الكمية", key: "quantity" },
    { label: "الوزن الإجمالي", key: "total_weight" },
    { label: "السعر الإجمالي", key: "total_price" },
    // { label: "المبلغ المتبقي", key: "remaining_amount" },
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

  const handleShowDetails = (data) => {
    // لو جاي من الجدول
    const sales = data?.originalData?.sales || data?.sales;

    if (sales && sales.length > 0) {
      const formattedDetails = sales.map((sale, index) => ({
        index: index + 1,
        name: sale.item?.name || "غير محدد",
        permission_number: sale.permission_number || "غير محدد",
        tax: sale.tax || 0,
        size: sale.size,
        price_type: sale.price_type || "-",
        price: sale.price || 0,
        price_based_on_type: sale.price_based_on_type || 0,
        weight: sale.weight || 0,
        quantity: sale.quantity || 0,
        total_weight: sale.total_weight || 0,
        total_price: sale.total_price || 0,
        remaining_amount: sale.remaining_amount || 0,
        originalSale: sale,
      }));

      setSelectedPurchaseDetails(formattedDetails);
      setOpen(true);
    }
  };

  /*فتح فورم المرتجع*/
  const handleShowDetailsM = (row) => {
    setSelectedRowForRefund(row);
    setOpenM(true);
    // تفريغ العناصر المؤقتة عند فتح المودال
    setTempPartialRefunds([]);
  };
  // دالة لإضافة عنصر للمرتجع الجزئي في اللوكال
  const handleAddPartialItem = (sale) => {
    const existingItem = tempPartialRefunds.find(
      (item) => item.sale_operation_id === sale.id
    );

    if (existingItem) {
      // إذا العنصر موجود بالفعل، نحدثه
      const updatedItems = tempPartialRefunds.map((item) =>
        item.sale_operation_id === sale.id
          ? {
              ...item,
              returned_quantity: parseFloat(sale.returned_quantity || 0),
              returned_weight: parseFloat(sale.returned_weight || 0),
            }
          : item
      );
      setTempPartialRefunds(updatedItems);
    } else {
      // إذا العنصر جديد، نضيفه
      const newItem = {
        sale_operation_id: sale.id,
        returned_quantity: parseFloat(sale.returned_quantity || 0),
        returned_weight: parseFloat(sale.returned_weight || 0),
        reason: "تلف في المنتج",
      };
      setTempPartialRefunds([...tempPartialRefunds, newItem]);
    }
  };
  // دالة لحفظ المرتجعات الجزئية النهائية
  const handleSavePartialRefunds = async () => {
    if (!selectedRowForRefund || tempPartialRefunds.length === 0) {
      alert("يرجى إضافة عناصر للمرتجع أولاً");
      return;
    }

    setRefundLoading(true);

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/refund/storeSale",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            invoice_id: selectedRowForRefund.originalData?.id,
            type: "partial",
            payment_status: "done",
            items: tempPartialRefunds,
            paid: refundPaid, // استخدام القيمة من الحقل
          }),
        }
      );

      const result = await response.json();

      if (response.ok && result.status) {
        setIsRefunded(true);
        setOpenM(false);
        setTempPartialRefunds([]);
        setRefundPaid(0); // إعادة تعيين الحقل
      } else {
        alert(result.message || "حدث خطأ في حفظ المرتجعات");
      }
    } catch (error) {
      console.error("Error saving partial refunds:", error);
      alert("حدث خطأ في الاتصال بالسيرفر");
    } finally {
      setRefundLoading(false);
    }
  };
  const [returnQuantities, setReturnQuantities] = useState({});
  const [returnWeights, setReturnWeights] = useState({});

  // دالة تحديث الكمية المرتجعة
  const updateReturnQuantity = (saleId, value) => {
    setReturnQuantities({
      ...returnQuantities,
      [saleId]: value,
    });
  };

  // دالة تحديث الوزن المرتجع
  const updateReturnWeight = (saleId, value) => {
    setReturnWeights({
      ...returnWeights,
      [saleId]: value,
    });
  };

  // دالة لإرسال المرتجع الكلي
  const handleConfirmRefund = async () => {
    if (!selectedRowForRefund) return;

    setRefundLoading(true);

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/refund/storeSale",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            invoice_id: selectedRowForRefund.originalData?.id,
            type: "full",
            payment_status: "done",
            paid: 0,
          }),
        }
      );

      const result = await response.json();

      if (response.ok && result.status) {
        setIsRefunded(true);
        setOpenM(false);
      } else {
        alert(result.message || "حدث خطأ في الإرجاع");
      }
    } catch (error) {
      console.error("Error refunding sale:", error);
      alert("حدث خطأ في الاتصال بالسيرفر");
    } finally {
      setRefundLoading(false);
    }
  };

  const [userType, setUserType] = useState("buy"); // 'sell' أو 'buy'

  /*طباعه*/
    const handleShowDetailsP = (data) => {
    // لو جاي من الجدول
    const sales = data?.originalData?.sales || data?.sales;

    if (sales && sales.length > 0) {
      const formattedDetails = sales.map((sale, index) => ({
        index: index + 1,
        name: sale.item?.name || "غير محدد",
        permission_number: sale.permission_number || "غير محدد",
        tax: sale.tax || 0,
        // size: sale.size,
        price_type: sale.price_type || "-",
        price: sale.price || 0,
        price_based_on_type: sale.price_based_on_type || 0,
        weight: sale.weight || 0,
        quantity: sale.quantity || 0,
        total_weight: sale.total_weight || 0,
        total_price: sale.total_price || 0,
        remaining_amount: sale.remaining_amount || 0,
        originalSale: sale,
      }));

      setSelectedPurchaseDetails(formattedDetails);
    }
  };
  const getFormattedDateTime = () => {
    const date = new Date().toLocaleString("ar-EG", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    setPrintDate(date);
  };

  const handlePrint = (row) => {
    handleShowDetailsP(row)
    setSelectedTransactionForPrint(row); // <-- حفظ المعاملة المحددة
    setPrintInvoice(true);
    getFormattedDateTime();
  };

  // أزرار الإجراءات للجدول الرئيسي
  const actions = [
    (row) => (
      <span
        onClick={() => handleShowDetails(row)}
        title="عرض التفاصيل"
        style={{ cursor: "pointer" }}
      >
        <DetailsItems />
      </span>
    ),
    (row) => {
      return (
        <span
          onClick={() => handleShowDetailsM(row)}
          title="مرتجع"
          style={{ cursor: "pointer" }}
        >
          <ReturnedIcon />
        </span>
      );
    },
    (row) => (
      <span
        onClick={() => handlePrint(row)}
        title="طباعة"
        style={{ cursor: "pointer" }}
      >
        <PrintIcon2 />
      </span>
    ),
  ];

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
                items_count: row.originalData.sales?.length,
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
              {/* <div className="additional-info">
                <h4>معلومات إضافية:</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">عدد الأصناف:</span>
                    <span className="info-value">
                      {selectedPurchaseDetails.length}
                    </span>
                  </div>
                  {selectedPurchaseDetails[0]?.originalSale && (
                    <>
                      <div className="info-item">
                        <span className="info-label">رقم التصريح:</span>
                        <span className="info-value">
                          {selectedPurchaseDetails[0].originalSale
                            .permission_number || "غير محدد"}
                        </span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">الوزن الإجمالي:</span>
                        <span className="info-value">
                          {selectedPurchaseDetails[0].originalSale
                            .total_weight || "0.00"}{" "}
                          كجم
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div> */}
            </div>
          ) : (
            <div className="no-data">
              <p>لا توجد تفاصيل متاحة</p>
            </div>
          )}
        </div>
      </MainModal>

      {/* عرض مرتجع بيع */}
      <MainModal
        isOpen={openM}
        onClose={() => {
          setOpenM(false);
          setSelectedRowForRefund(null);
        }}
        title="مرتجع بيع الفاتورة"
        icon={<DetailsItems />}
      >
        <div className="choose borderdiv">
          <p>نوع المرتجع</p>
          <div className="check">
            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="refundsell"
                checked={userType === "refundsell"}
                onChange={() => setUserType("refundsell")}
              />
              <span className="circle"></span>
              مرتجع كلي
            </label>

            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="refundbuy"
                checked={userType === "refundbuy"}
                onChange={() => setUserType("refundbuy")}
              />
              <span className="circle"></span>
              مرتجع جزئي
            </label>
          </div>
        </div>

        {/* المحتوى الظاهر حسب الاختيار */}
        {userType === "refundsell" && (
          <div>
            <button
              className="buttonglobal bluebutton"
              onClick={handleConfirmRefund}
              disabled={refundLoading}
            >
              {refundLoading ? "جاري الإرجاع..." : "تأكيد"}
            </button>
          </div>
        )}

        {userType === "refundbuy" && (
          <div>
            {selectedRowForRefund?.originalData?.sales &&
            selectedRowForRefund.originalData.sales.length > 0 ? (
              <div className="details-container">
                <div className="borderdiv  table-scroll-container">
                  <div className="table-table-container">
                    <table className="custom-table">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>اسم العنصر</th>
                          <th>الكمية الأصلي</th>
                          <th>الوزن الأصلي</th>
                          <th>الكمية المرتجعة</th>
                          <th>الوزن المرتجع</th>
                          <th>المدفوع</th>
                          <th>إجراء</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedRowForRefund.originalData.sales.map(
                          (sale, index) => (
                            <tr key={sale.id}>
                              <td>{index + 1}</td>
                              <td>{sale.item?.name || "غير محدد"}</td>
                              <td>{sale.quantity}</td>
                              <td>{sale.weight}</td>
                              <td>
                                <input
                                  type="number"
                                  step="0.01"
                                  value={returnQuantities[sale.id] || ""}
                                  onChange={(e) =>
                                    updateReturnQuantity(
                                      sale.id,
                                      e.target.value
                                    )
                                  }
                                  style={{ width: "100px" }}
                                />
                              </td>
                              <td>
                                <input
                                  type="number"
                                  step="0.01"
                                  value={returnWeights[sale.id] || ""}
                                  onChange={(e) =>
                                    updateReturnWeight(sale.id, e.target.value)
                                  }
                                  style={{ width: "100px" }}
                                />
                              </td>
                              <td>
                                <input
                                  type="number"
                                  step="0.01"
                                  value={refundPaid}
                                  onChange={(e) =>
                                    setRefundPaid(
                                      parseFloat(e.target.value) || 0
                                    )
                                  }
                                  style={{
                                    padding: "8px",
                                    border: "1px solid #ccc",
                                    borderRadius: "4px",
                                  }}
                                  placeholder="أدخل المبلغ المدفوع"
                                />
                              </td>
                              <td>
                                <button
                                  className="buttonglobal bluebutton"
                                  onClick={() => {
                                    const saleWithData = {
                                      ...sale,
                                      returned_quantity:
                                        returnQuantities[sale.id] || 0,
                                      returned_weight:
                                        returnWeights[sale.id] || 0,
                                    };
                                    handleAddPartialItem(saleWithData);
                                  }}
                                >
                                  ارجاع
                                </button>
                              </td>
                            </tr>
                          )
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* عرض العناصر المحفوظة مؤقتاً */}
                {tempPartialRefunds.length > 0 && (
                  <div className="saved-items">
                    <h5>العناصر المحفوظة للمرتجع:</h5>
                    <ul>
                      {tempPartialRefunds.map((item, index) => (
                        <li key={index}>
                          العنصر {index + 1}: كمية {item.returned_quantity} -
                          وزن {item.returned_weight}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* زر حفظ المرتجعات النهائي */}
                <div className="save-refunds">
                  <button
                    className="buttonglobal bluebutton"
                    onClick={handleSavePartialRefunds}
                    disabled={refundLoading || tempPartialRefunds.length === 0}
                  >
                    {refundLoading ? "جاري الحفظ..." : "حفظ المرتجعات"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="no-data">
                <p>لا توجد عناصر لهذه الفاتورة</p>
              </div>
            )}
          </div>
        )}
      </MainModal>

      {/* طباعة فاتورة */}
      <MainModal
        isOpen={printInvoice}
        onClose={() => {
          setPrintInvoice(false);
          setSelectedTransactionForPrint(null);
        }}
        title="طباعة الفاتورة"
        icon={<PrintIcon2 />}
      >
        <Invoice
          printDate={printDate}
          columns={columns2}
          data={selectedPurchaseDetails}
          transactionData={selectedTransactionForPrint} // <-- تمرر المعاملة المحددة
        />
      </MainModal>
    </div>
  );
};

export default SellTable;
