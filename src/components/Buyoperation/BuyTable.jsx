import "./Buy.css";
import { useState, useEffect } from "react";
import { DetailsItems, formatDateTim } from "../icons/icons";
import TableView from "./../Subcomponents/TableView";
import MainModal from "../MainModelP";
import OperationCard from "./OperationCard";

const BuyTable = ({ filterName, filterDate }) => {
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [viewMode, setViewMode] = useState("table"); // <-- table أو card

  const token = localStorage.getItem("token");

  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [selectedPurchaseDetails, setSelectedPurchaseDetails] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 10;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  //المرتجع
  const [openRefund, setOpenRefund] = useState(false); // مودال المرتجع
  const [selectedRowForRefund, setSelectedRowForRefund] = useState(null); // الصف المحدد
  const [isRefunded, setIsRefunded] = useState(false); // حالة الإرجاع
  const [refundLoading, setRefundLoading] = useState(false); // تحميل
  const [refundType, setRefundType] = useState("full"); // نوع المرتجع
  const [tempPartialRefunds, setTempPartialRefunds] = useState([]); // العناصر المؤقتة
  const [returnQuantities, setReturnQuantities] = useState({}); // الكميات المرتجعة
  const [returnWeights, setReturnWeights] = useState({}); // الأوزان المرتجعة
  const [refundPaid, setRefundPaid] = useState(0); // حقل المدفوع للمشتريات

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
  // const columns2 = [
  //   { label: "رقم العملية", key: "index" },
  //   { label: "اسم العنصر", key: "name" },
  //   { label: "الحالة", key: "status" },
  //   { label: "الوحدة", key: "unit" },
  //   { label: "المخزون", key: "stock" },
  //   { label: "الحد الأدنى للمخزون", key: "min_stock" },
  //   { label: "الوزن المتاح", key: "available_weight" },
  //   { label: "المخزون غير المتاح", key: "unavailable_stock" },
  //   { label: "الوزن غير المتاح", key: "unavailable_weight" },
  //   { label: "الحد الأدنى للوزن المتاح", key: "min_available_weight" },
  //   { label: "تاريخ الإضافة", key: "created_at" },
  // ];
  // 1. تعديل أعمدة جدول التفاصيل (columns2) ليحتوي على الأعمدة المطلوبة فقط
  const columns2 = [
    { label: "اسم العنصر", key: "item_name" },
    { label: "رقم التصريح", key: "permission_number" },
    { label: "الضريبة", key: "tax" },
    { label: "الحجم", key: "size" },
    { label: "نوع السعر", key: "price_type" },
    { label: "السعر", key: "price" },
    { label: "نوع السعر المعتمد", key: "price_based_on_type" },
    { label: "الوزن", key: "weight" },
    { label: "الكمية", key: "quantity" },
    { label: "الوزن الإجمالي", key: "total_weight" },
    { label: "السعر الإجمالي", key: "total_price" },
    { label: "المبلغ المتبقي", key: "remaining_amount" },
  ];

  // {تفاصيل بكره ام استيراد}
  // تفاصيل الرول
  const columns3 = [
    { label: "الطول", key: "length" },
    { label: "العرض", key: "width" },
    { label: "الجرام", key: "gram" },
    { label: "سعر المتر", key: "meter_price" },
    { label: "عدد الرولات", key: "roll_count" },
    { label: "وزن الرول", key: "roll_weight" },
    { label: "سعر الرول", key: "roll_price" },
    { label: "إجمالي الوزن", key: "total_weight" },
    { label: "إجمالي السعر", key: "total_price" },
    { label: "سعر الطن", key: "ton_price" },
  ];
  // تفاصيل الدولار
  const columns4 = [
    { label: "قيمة الدولار", key: "dollar_amount" },
    { label: "سعر الصرف", key: "exchange_rate" },
    { label: "الجمارك", key: "customs" },
    { label: "مصروفات البنك", key: "bank_fees" },
    { label: "القيمة بالجنيه", key: "amount_in_egp" },
    { label: "الإجمالي", key: "total_amount" },
  ];
  // تفاصيل الكيلو
  const columns5 = [
    { label: "سعر الوحدة", key: "price_per_unit" },
    { label: "نوع العملة", key: "currency_type" },
    { label: "سعر صرف الكيلو", key: "exchange_rate" },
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
          "https://backendthree.mansourpack.com/api/purshase/index",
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
          date: formatDateTim(item.date),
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

  //   const handleShowDetails = (data) => {
  //   // يدعم الجدول والكارد
  //   const purchases =
  //     data?.purchases || data?.originalData?.purchases;

  //   if (purchases && purchases.length > 0) {
  //     const formattedDetails = purchases.map((purchase, index) => ({
  //       index: index + 1,
  //       name: purchase.item?.name || "غير محدد",
  //       status: purchase.item?.status || "غير محدد",
  //       unit: purchase.item?.unit || "غير محدد",
  //       stock: purchase.item?.stock || 0,
  //       min_stock: purchase.item?.min_stock || 0,
  //       available_weight: purchase.item?.available_weight || "0.00",
  //       unavailable_stock: purchase.item?.unavailable_stock || 0,
  //       unavailable_weight: purchase.item?.unavailable_weight || "0.00",
  //       min_available_weight:
  //         purchase.item?.min_available_weight || "0.00",
  //       created_at:  formatDateTim(purchase.item?.created_at),
  //       originalPurchase: purchase,
  //     }));

  //     setSelectedPurchaseDetails(formattedDetails);
  //     setOpen(true);
  //   }
  // };

  // أزرار الإجراءات للجدول الرئيسي

  // 2. تعديل دالة handleShowDetails
  const handleShowDetails = (data) => {
    // يدعم الجدول والكارد
    const purchases = data?.purchases || data?.originalData?.purchases;

    if (purchases && purchases.length > 0) {
      const formattedDetails = purchases.map((purchase, index) => ({
        index: index + 1,
        item_name: purchase.item?.name || "غير محدد",
        permission_number: purchase.permission_number || "غير محدد",
        tax: purchase.tax,
        size: purchase.size || "غير محدد",
        price_type: purchase.price_type || "غير محدد",
        price: purchase.price,
        price_based_on_type: purchase.price_based_on_type || "غير محدد",
        weight: purchase.weight,
        quantity: purchase.quantity,
        total_weight: purchase.total_weight,
        total_price: purchase.total_price,
        remaining_amount: purchase.remaining_amount,
        originalPurchase: purchase, // حفظ البيانات الأصلية للوصول إلى roll_calculation, dollar_calculation, kilo_calculation
      }));

      setSelectedPurchaseDetails(formattedDetails);
      setOpen(true);
    }
  };
  // const actions = [
  //   (row) => (
  //     <span
  //       onClick={() => handleShowDetails(row)}
  //       style={{ cursor: "pointer" }}
  //       title="عرض التفاصيل"
  //     >
  //       <DetailsItems style={{ color: "#007bff", fontSize: "20px" }} /> عرض
  //       تفاصيل الاصناف
  //     </span>
  //   ),
  // ];
  // const actions2 = [
  //   (row) => (
  //     <span
  //       onClick={() => {
  //         const rollData = row.originalPurchase?.roll_calculation
  //           ? [{ ...row.originalPurchase.roll_calculation }]
  //           : [];

  //         const dollarData = row.originalPurchase?.dollar_calculation
  //           ? [{ ...row.originalPurchase.dollar_calculation }]
  //           : [];

  //         // نخزنهم في state منفصل بدل selectedPurchaseDetails
  //         setSelectedPurchaseDetails({
  //           roll: rollData,
  //           dollar: dollarData,
  //         });

  //         setOpen2(true);
  //       }}
  //       style={{ cursor: "pointer" }}
  //       title="تفاصيل إضافية"
  //     >
  //       <DetailsItems style={{ color: "red" }} />
  //     </span>
  //   ),
  // ];

  // حساب عدد الصفحات

  // دالة فتح مودال المرتجع
  // const handleShowRefund = (row) => {
  //   setSelectedRowForRefund(row);
  //   setOpenRefund(true);
  //   setTempPartialRefunds([]);
  // };
  const handleShowRefund = (row) => {
    setSelectedRowForRefund(row);
    setOpenRefund(true);
    setTempPartialRefunds([]);
    setRefundPaid(0); // إعادة تعيين المدفوع
  };
  // دالة تحديث الكمية المرتجعة
  const updateReturnQuantity = (purchaseId, value) => {
    setReturnQuantities({
      ...returnQuantities,
      [purchaseId]: value,
    });
  };

  // دالة تحديث الوزن المرتجع
  const updateReturnWeight = (purchaseId, value) => {
    setReturnWeights({
      ...returnWeights,
      [purchaseId]: value,
    });
  };

  // دالة إضافة عنصر للمرتجع الجزئي
  const handleAddPartialItem = (purchase) => {
    const existingItem = tempPartialRefunds.find(
      (item) => item.purchase_operation_id === purchase.id
    );

    if (existingItem) {
      const updatedItems = tempPartialRefunds.map((item) =>
        item.purchase_operation_id === purchase.id
          ? {
              ...item,
              returned_quantity: parseFloat(purchase.returned_quantity || 0),
              returned_weight: parseFloat(purchase.returned_weight || 0),
            }
          : item
      );
      setTempPartialRefunds(updatedItems);
    } else {
      const newItem = {
        purchase_operation_id: purchase.id,
        returned_quantity: parseFloat(purchase.returned_quantity || 0),
        returned_weight: parseFloat(purchase.returned_weight || 0),
        reason: "تلف في المنتج",
      };
      setTempPartialRefunds([...tempPartialRefunds, newItem]);
    }
  };

  // دالة المرتجع الكلي
  const handleConfirmRefund = async () => {
    if (!selectedRowForRefund) return;

    setRefundLoading(true);

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/refund/storePurchase",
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
            payment_method: "cash",
            date: new Date().toISOString().split("T")[0], // تاريخ اليوم
          }),
        }
      );

      const result = await response.json();

      if (response.ok && result.status) {
        setIsRefunded(true);
        setOpenRefund(false);
        alert("تم إرجاع الفاتورة بنجاح");
      } else {
        alert(result.message || "حدث خطأ في الإرجاع");
      }
    } catch (error) {
      console.error("Error refunding purchase:", error);
      alert("حدث خطأ في الاتصال بالسيرفر");
    } finally {
      setRefundLoading(false);
    }
  };

  // دالة حفظ المرتجع الجزئي
  // const handleSavePartialRefunds = async () => {
  //   if (!selectedRowForRefund || tempPartialRefunds.length === 0) {
  //     alert("يرجى إضافة عناصر للمرتجع أولاً");
  //     return;
  //   }

  //   setRefundLoading(true);

  //   try {
  //     const response = await fetch(
  //       "https://backendthree.mansourpack.com/api/refund/storePurchase",
  //       {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${token}`,
  //         },
  //         body: JSON.stringify({
  //           invoice_id: selectedRowForRefund.originalData?.id,
  //           type: "partial",
  //           payment_status: "done",
  //           items: tempPartialRefunds,
  //           paid: 0,
  //           payment_method: "cash",
  //           date: new Date().toISOString().split("T")[0],
  //         }),
  //       }
  //     );

  //     const result = await response.json();

  //     if (response.ok && result.status) {
  //       setIsRefunded(true);
  //       setOpenRefund(false);
  //       setTempPartialRefunds([]);
  //       alert("تم حفظ المرتجعات بنجاح");
  //     } else {
  //       alert(result.message || "حدث خطأ في حفظ المرتجعات");
  //     }
  //   } catch (error) {
  //     console.error("Error saving partial refunds:", error);
  //     alert("حدث خطأ في الاتصال بالسيرفر");
  //   } finally {
  //     setRefundLoading(false);
  //   }
  // };
  // دالة حفظ المرتجع الجزئي
  const handleSavePartialRefunds = async () => {
    if (!selectedRowForRefund || tempPartialRefunds.length === 0) {
      alert("يرجى إضافة عناصر للمرتجع أولاً");
      return;
    }

    setRefundLoading(true);

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/refund/storePurchase",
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
            payment_method: "cash",
            date: new Date().toISOString().split("T")[0],
          }),
        }
      );

      const result = await response.json();

      if (response.ok && result.status) {
        setIsRefunded(true);
        setOpenRefund(false);
        setTempPartialRefunds([]);
        setRefundPaid(0); // إعادة تعيين الحقل
        alert("تم حفظ المرتجعات بنجاح");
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
    (row) => {
      // تحقق إذا كان هذا الصف هو الذي تم إرجاعه
      const isThisRowRefunded =
        isRefunded &&
        selectedRowForRefund?.originalData?.id === row.originalData?.id;

      return (
        <span
          onClick={() => !isThisRowRefunded && handleShowRefund(row)}
          className={`red buttonglobal ${isThisRowRefunded ? "disabled" : ""}`}
          style={{
            cursor: isThisRowRefunded ? "default" : "pointer",
            opacity: isThisRowRefunded ? 0.6 : 1,
          }}
        >
          {isThisRowRefunded ? "تم الإرجاع" : "مرتجع"}
        </span>
      );
    },
  ];
  const actions2 = [
    (row) => (
      <span
        onClick={() => {
          const rollData = row.originalPurchase?.roll_calculation
            ? [{ ...row.originalPurchase.roll_calculation }]
            : [];

          const dollarData = row.originalPurchase?.dollar_calculation
            ? [{ ...row.originalPurchase.dollar_calculation }]
            : [];

          const kiloData = row.originalPurchase?.kilo_calculation
            ? [
                {
                  ...row.originalPurchase.kilo_calculation,
                  created_at: formatDateTim(
                    row.originalPurchase.kilo_calculation.created_at
                  ),
                },
              ]
            : [];

          // نخزنهم في state منفصل بدل selectedPurchaseDetails
          setSelectedPurchaseDetails({
            roll: rollData,
            dollar: dollarData,
            kilo: kiloData,
          });

          setOpen2(true);
        }}
        style={{ cursor: "pointer" }}
        title="تفاصيل إضافية"
      >
        <DetailsItems style={{ color: "red" }} />
      </span>
    ),
  ];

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
        <h4 style={{ color: "green" }}>المشتريات</h4>
        <div className="table-info">
          <span>إجمالي المشتريات: {filteredTransactions.length}</span>
        </div>
        <button
          className="buttonglobal bluebutton"
          onClick={handleToggleView}
          style={{ marginBottom: "16px" }}
        >
          {viewMode === "table" ? "عرض كروت" : "عرض جدول"}
        </button>
      </div>

      {/* <TableView
        tableId="table-to-print"
        columns={columns}
        data={filteredTransactions.slice((page - 1) * limit, page * limit)}
        page={page}
        total={filteredTransactions.length}
        limit={limit}
        onPageChange={(p) => setPage(p)}
        actions={actions}
        emptyMessage="لا توجد بيانات متاحة"
      /> */}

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
                ...row.originalData, // يحتوي على purchases
                items_count: row.originalData.purchases?.length,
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
                  actions={actions2}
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
              </div> */}
            </div>
          ) : (
            <div className="no-data">
              <p>لا توجد تفاصيل متاحة</p>
            </div>
          )}
        </div>
      </MainModal>

      {/* عرض تفاصيل اكثر للصنف */}
      {/* <MainModal
        isOpen={open2}
        onClose={() => {
          setOpen2(false);
          setOpen(false);

          setSelectedPurchaseDetails([]);
        }}
        title="تفاصيل إضافية"
        size="xl"
      >
        <div className="modal-content">

          {selectedPurchaseDetails?.roll?.length > 0 ? (
            <div className="details-container">
              <h4>تفاصيل الرول</h4>
              <TableView
                columns={columns3}
                data={selectedPurchaseDetails.roll}
                page={1}
                total={selectedPurchaseDetails.roll.length}
                limit={10}
                pagination={false}
              />

              {selectedPurchaseDetails?.dollar?.length > 0 && (
                <>
                  <h4 style={{ marginTop: "20px" }}>تفاصيل الدولار</h4>
                  <TableView
                    columns={columns4}
                    data={selectedPurchaseDetails.dollar}
                    page={1}
                    total={selectedPurchaseDetails.dollar.length}
                    limit={10}
                    pagination={false}
                  />
                </>
              )}
            </div>
          ) : (
            <div className="no-data">
              <p>لا توجد تفاصيل متاحة</p>
            </div>
          )}
        </div>
      </MainModal> */}
      {/* عرض تفاصيل اكثر للصنف */}
      <MainModal
        isOpen={open2}
        onClose={() => {
          setOpen2(false);
          setOpen(false);
          setSelectedPurchaseDetails([]);
        }}
        title="تفاصيل إضافية"
        size="xl"
      >
        <div className="modal-content">
          {selectedPurchaseDetails?.roll?.length > 0 ||
          selectedPurchaseDetails?.dollar?.length > 0 ||
          selectedPurchaseDetails?.kilo?.length > 0 ? (
            <div className="details-container">
              {/* تفاصيل الرول */}
              {selectedPurchaseDetails?.roll?.length > 0 && (
                <>
                  <h4>تفاصيل الرول</h4>
                  <TableView
                    columns={columns3}
                    data={selectedPurchaseDetails.roll}
                    page={1}
                    total={selectedPurchaseDetails.roll.length}
                    limit={10}
                    pagination={false}
                  />
                </>
              )}

              {/* تفاصيل الدولار */}
              {selectedPurchaseDetails?.dollar?.length > 0 && (
                <>
                  <h4 style={{ marginTop: "20px" }}>تفاصيل الدولار</h4>
                  <TableView
                    columns={columns4}
                    data={selectedPurchaseDetails.dollar}
                    page={1}
                    total={selectedPurchaseDetails.dollar.length}
                    limit={10}
                    pagination={false}
                  />
                </>
              )}

              {/* تفاصيل الكيلو */}
              {selectedPurchaseDetails?.kilo?.length > 0 && (
                <>
                  <h4 style={{ marginTop: "20px" }}>تفاصيل الكيلو</h4>
                  <TableView
                    columns={columns5}
                    data={selectedPurchaseDetails.kilo}
                    page={1}
                    total={selectedPurchaseDetails.kilo.length}
                    limit={10}
                    pagination={false}
                  />
                </>
              )}
            </div>
          ) : (
            <div className="no-data">
              <p>لا توجد تفاصيل متاحة</p>
            </div>
          )}
        </div>
      </MainModal>

      {/* عرض مرتجع المشتريات */}
      <MainModal
        isOpen={openRefund}
        onClose={() => {
          setOpenRefund(false);
          setSelectedRowForRefund(null);
          setTempPartialRefunds([]);
        }}
        title="مرتجع فاتورة مشتريات"
        size="xl"
      >
        <div className="choose borderdiv">
          <p>نوع المرتجع</p>
          <div className="check">
            <label className="custom-radio">
              <input
                type="radio"
                name="refundType"
                value="full"
                checked={refundType === "full"}
                onChange={() => setRefundType("full")}
              />
              <span className="circle"></span>
              مرتجع كلي
            </label>

            <label className="custom-radio">
              <input
                type="radio"
                name="refundType"
                value="partial"
                checked={refundType === "partial"}
                onChange={() => setRefundType("partial")}
              />
              <span className="circle"></span>
              مرتجع جزئي
            </label>
          </div>
        </div>

        {/* المحتوى الظاهر حسب الاختيار */}
        {refundType === "full" && (
          <div>
            <button
              className="buttonglobal bluebutton"
              onClick={handleConfirmRefund}
              disabled={refundLoading}
            >
              {refundLoading ? "جاري الإرجاع..." : "تأكيد الإرجاع الكلي"}
            </button>
          </div>
        )}

        {refundType === "partial" && (
          <div>
            {selectedRowForRefund?.originalData?.purchases &&
            selectedRowForRefund.originalData.purchases.length > 0 ? (
              <div className="details-container">
                <div className="borderdiv full table-scroll-container">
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
                        {selectedRowForRefund.originalData.purchases.map(
                          (purchase, index) => (
                            <tr key={purchase.id}>
                              <td>{index + 1}</td>
                              <td>{purchase.item?.name || "غير محدد"}</td>
                              <td>{purchase.quantity}</td>
                              <td>{purchase.weight}</td>
                              <td>
                                <input
                                  type="number"
                                  step="0.01"
                                  value={returnQuantities[purchase.id] || ""}
                                  onChange={(e) =>
                                    updateReturnQuantity(
                                      purchase.id,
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
                                  value={returnWeights[purchase.id] || ""}
                                  onChange={(e) =>
                                    updateReturnWeight(
                                      purchase.id,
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
                                    const purchaseWithData = {
                                      ...purchase,
                                      returned_quantity:
                                        returnQuantities[purchase.id] || 0,
                                      returned_weight:
                                        returnWeights[purchase.id] || 0,
                                    };
                                    handleAddPartialItem(purchaseWithData);
                                  }}
                                >
                                  إضافة للمرتجع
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
    </div>
  );
};

export default BuyTable;
