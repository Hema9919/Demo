import "./css/Pages.css";
import { useState, useEffect, useCallback } from "react";
import Operations from "./../components/Operations";
import {
  DeliverypermitIcon,
  ClearIcon,
  Add,
  EyeeIcon,
  EdittIcon,
  DeleteIcon,
  ClientsIcon,
  formatDateTim,
} from "../components/icons/icons";
import MainModal from "../components/MainModelP";
import { DetailsItems } from "./../components/icons/icons";
import TableView from "./../components/Subcomponents/TableView";
import SuccessEdite from "./../components/Subcomponents/SuccessEdite";
import Success from "./../components/Subcomponents/SuccessEdite";

import Delete from "./../components/Subcomponents/Delete";
import Layout from "../components/Layout";
import LableData from "./../components/Subcomponents/LableData";

const DeliveryPermit = () => {
  const API_URL = "https://backendthree.mansourpack.com/api";
  const [open, setOpen] = useState(false);
  const [openDetails, setOpenDetails] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [success, setSuccess] = useState(false);
  const [successedit, setSuccessEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 10;
  const [editMode, setEditMode] = useState(false);
  const [currentEditId, setCurrentEditId] = useState(null);
  const [selectedDeliveryDetails, setSelectedDeliveryDetails] = useState(null);
  const [deliveries, setDeliveries] = useState([]);
  const [filteredDeliveries, setFilteredDeliveries] = useState([]);
  const [clients, setClients] = useState([]);

  // جلب الاصناف المقترحة بناءً على العميل
  const [recommendations, setRecommendations] = useState({
    recommended: [],
    others: [],
  });

  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedItemId, setSelectedItemId] = useState("");
  const [selectedItemName, setSelectedItemName] = useState("");

  // Form states
  const [permissionNumber, setPermissionNumber] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("credit"); // 'credit' أو 'done'
  const [paid, setPaid] = useState(0);
  const [selectedClientId, setSelectedClientId] = useState("");
  const [selectedClient, setSelectedClient] = useState(null);
  const [type, setType] = useState("cutting");
  const [size, setSize] = useState("");
  const [priceType, setPriceType] = useState("gram");
  const [price, setPrice] = useState(0);
  const [priceBasedOnType, setPriceBasedOnType] = useState(0);

  const [weight, setWeight] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [totalWeight, setTotalWeight] = useState(0);
  const [manufacturingRate, setManufacturingRate] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [tax, setTax] = useState(0);
  const [priceOfTax, setPriceOfTax] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalPriceB, setTotalPriceB] = useState(0);
  const [editItemIndex, setEditItemIndex] = useState(null);

  // Filter states
  const [itemNumberFilter, setItemNumberFilter] = useState("");
  const [itemNameFilter, setItemNameFilter] = useState("");
  const [cartonTypeFilter, setCartonTypeFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  // Columns for main table
  const columns = [
    { label: "#", key: "index" },
    { label: "رقم الإذن", key: "permission_number" },
    { label: "التاريخ", key: "date" },
    { label: "العميل", key: "client_name" },
    { label: "حالة الدفع", key: "payment_status" },
    { label: "طريقة الدفع", key: "payment_method" },
    { label: "المدفوع", key: "paid" },
    { label: "حالة الموافقة", key: "approval_status" },
  ];

  // Columns for items details table
  const columns2 = [
    { label: "#", key: "index" },
    { label: "اسم العنصر", key: "item_name" },
    { label: "النوع", key: "type" },
    { label: "المقاس", key: "size" },
    { label: "نوع السعر", key: "price_type" },
    { label: "السعر", key: "price" },
    { label: "الوزن", key: "weight" },
    { label: "الكمية", key: "quantity" },
    { label: "الوزن الإجمالي", key: "total_weight" },
    { label: "نسبة المصنعية", key: "manufacturing_rate" },
    { label: "الخصم", key: "discount" },
    { label: "الضريبة", key: "tax" },
    { label: "السعر الإجمالي", key: "total_price" },
  ];

  // Actions for main table
  const actions = [
    // View details
    (row) => (
      <span
        onClick={() => handleViewDetails(row.rawData)}
        style={{ cursor: "pointer", marginRight: "10px" }}
        title="عرض التفاصيل"
      >
        <EyeeIcon />
      </span>
    ),
    // Edit
    // (row) => (
    //   <span
    //     onClick={() => handleEdit(row.rawData)}
    //     style={{ cursor: "pointer", marginRight: "10px" }}
    //     title="تعديل"
    //   >
    //     <EdittIcon />
    //   </span>
    // ),
    // Delete
    (row) => (
      <span
        onClick={() => handleDeleteClick(row.rawData)}
        style={{ cursor: "pointer", marginRight: "10px" }}
        title="حذف"
      >
        <DeleteIcon />
      </span>
    ),
    // Approve
    (row) => (
      <button
        onClick={() => handleApprove(row.permission_number)}
        disabled={row.approval_status === "approved"}
        style={{
          padding: "5px 10px",
          backgroundColor:
            row.approval_status === "approved" ? "#ccc" : "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor:
            row.approval_status === "approved" ? "not-allowed" : "pointer",
          marginRight: "5px",
        }}
        title="موافقة"
      >
        ✓
      </button>
    ),
    // Reject
    (row) => (
      <button
        onClick={() => handleReject(row.permission_number)}
        disabled={row.approval_status === "rejected"}
        style={{
          padding: "5px 10px",
          backgroundColor:
            row.approval_status === "rejected" ? "#ccc" : "#f44336",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor:
            row.approval_status === "rejected" ? "not-allowed" : "pointer",
        }}
        title="رفض"
      >
        ✗
      </button>
    ),
  ];

  // Actions for items table in form
  const actions2 = [
    // Edit item
    (row) => (
      <span
        onClick={() => handleEditItem(row.originalIndex)}
        style={{ cursor: "pointer", marginRight: "10px" }}
        title="تعديل العنصر"
      >
        <EdittIcon />
      </span>
    ),
    // Delete item
    (row) => (
      <span
        onClick={() => handleDeleteItem(row.originalIndex)}
        style={{ cursor: "pointer" }}
        title="حذف العنصر"
      >
        <DeleteIcon />
      </span>
    ),
  ];

  // Fetch clients
  const fetchClients = async () => {
    try {
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");
      const response = await fetch(`${API_URL}/client/index`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.status) {
        setClients(data.data);
      }
    } catch (error) {
      console.error("Error fetching clients:", error);
    }
  };

  // جلب الاصناف المقترحة بناءً على العميل
  useEffect(() => {
    if (!selectedClientId) {
      setRecommendations({
        recommended: [],
        others: [],
      });
      return;
    }

    const fetchRecommendations = async () => {
      try {
        const token =
          localStorage.getItem("token") || sessionStorage.getItem("token");
        const res = await fetch(
          `${API_URL}/client/recommendation/${selectedClientId}`,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: token ? `Bearer ${token}` : "",
            },
          }
        );

        const data = await res.json();
        setRecommendations({
          recommended: data.recommended || [],
          others: data.others || [],
        });
      } catch (err) {
        console.error("Error fetching recommendations:", err);
        setRecommendations({
          recommended: [],
          others: [],
        });
      }
    };

    fetchRecommendations();
  }, [selectedClientId]);

  // Fetch deliveries
  const fetchDeliveries = async () => {
    try {
      setLoading(true);
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");
      const response = await fetch(`${API_URL}/delivery-note/indexDeliveries`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.status) {
        const formattedData = data.data.map((item, index) => ({
          index: index + 1,
          permission_number: item.permission_number,
          date: formatDateTim(item.date),

          client_name: item.client?.name || "غير محدد",
          payment_status:
            item.payment?.status === "credit"
              ? "ائتمان"
              : item.payment?.status === "done"
              ? "تم الدفع"
              : "غير محدد",
          payment_method: item.payment?.method || "غير محدد",
          paid: item.payment.paid,
      
          approval_status:
            item.approval_status === "pending"
              ? "قيد الانتظار"
              : item.approval_status === "approved"
              ? "مقبول"
              : "مرفوض",
          rawData: item,
        }));
        setDeliveries(formattedData);
        setFilteredDeliveries(formattedData);
      }
    } catch (error) {
      console.error("Error fetching deliveries:", error);
    } finally {
      setLoading(false);
    }
  };

  // Apply filters
  const applyFilters = useCallback(() => {
    let filtered = [...deliveries];

    if (itemNumberFilter) {
      filtered = filtered.filter(
        (item) =>
          item.permission_number &&
          item.permission_number
            .toLowerCase()
            .includes(itemNumberFilter.toLowerCase())
      );
    }

    if (itemNameFilter) {
      filtered = filtered.filter(
        (item) =>
          item.client_name &&
          item.client_name.toLowerCase().includes(itemNameFilter.toLowerCase())
      );
    }

    if (dateFilter) {
      filtered = filtered.filter((item) => item.date === dateFilter);
    }

    setFilteredDeliveries(filtered);
    setPage(1);
  }, [deliveries, itemNumberFilter, itemNameFilter, dateFilter]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const calculateTotals = () => {
    const weightNum = parseFloat(weight) || 0;
    const quantityNum = parseFloat(quantity) || 0;
    const priceNum = parseFloat(price) || 0;
    const calculatedTotalWeight = weightNum * quantityNum;
    setTotalWeight(calculatedTotalWeight);

    let calculatedTotalPrice = 0;

    if (priceType === "roll") {
      calculatedTotalPrice = priceNum * quantityNum;
    } else {
      calculatedTotalPrice = priceNum * calculatedTotalWeight;
    }

    const taxNum = parseFloat(tax) || 0;
    const discountNum = parseFloat(discount) || 0;

    // const manufacturingRateNum = parseFloat(manufacturingRate) || 0;

    // // manufacturing rate
    // if (manufacturingRateNum > 0) {
    //   calculatedTotalPrice +=
    //     (calculatedTotalPrice * manufacturingRateNum) / 100;
    // }

    // tax
    if (taxNum > 0) {
      const taxAmount = calculatedTotalPrice * taxNum;
      setPriceOfTax(taxAmount);
      calculatedTotalPrice -= taxAmount;
    } else {
      setPriceOfTax(0);
    }
    // discount
    if (discountNum > 0) {
      calculatedTotalPrice -= calculatedTotalPrice * discountNum;
    }

    setTotalPrice(calculatedTotalPrice);
    setTotalPriceB(calculatedTotalPrice);
  };

  useEffect(() => {
    calculateTotals();
  }, [weight, quantity, price, discount, tax, manufacturingRate, priceType]);

  // Handle client selection
  const handleSelectClient = (e) => {
    const clientId = e.target.value;
    setSelectedClientId(clientId);
    const client = clients.find((c) => c.id == clientId);
    setSelectedClient(client || null);
    // Reset selected item when client changes
    setSelectedItemId("");
    setSelectedItemName("");
  };

  // Handle item selection
  const handleSelectItem = (e) => {
    const itemId = e.target.value;
    const itemName = e.target.options[e.target.selectedIndex].text;
    setSelectedItemId(itemId);
    setSelectedItemName(itemName);

    // Try to find the item in recommendations to get its price
    const allItems = [
      ...recommendations.recommended,
      ...recommendations.others,
    ];
    const selectedItem = allItems.find((item) => item.id == itemId);
    if (selectedItem && selectedItem.price) {
      setPrice(selectedItem.price);
    }
  };

  // Add item to list
  const handleAddItem = () => {
    if (!selectedItemId) {
      alert("الرجاء اختيار صنف");
      return;
    }

    const itemData = {
      item_id: selectedItemId,
      item_name: selectedItemName,
      type: type,
      size: size,
      price_type: priceType,
      price: parseFloat(price) || 0,
      price_based_on_type: parseFloat(price) || 0,
      weight: parseFloat(weight) || 0,
      quantity: parseFloat(quantity) || 1,
      total_weight: parseFloat(totalWeight) || 0,
      manufacturing_rate: parseFloat(manufacturingRate) || 0,
      discount: parseFloat(discount) || 0,
      tax: parseFloat(tax) || 0,
      price_of_tax: parseFloat(priceOfTax) || 0,
      total_price: parseFloat(totalPrice) || 0,
      total_price_b: parseFloat(totalPriceB) || 0,
    };

    if (editItemIndex !== null) {
      // Edit existing item
      const updatedItems = [...selectedItems];
      updatedItems[editItemIndex] = { ...itemData, index: editItemIndex + 1 };
      setSelectedItems(updatedItems);
      setEditItemIndex(null);
    } else {
      // Add new item
      const newItem = { ...itemData, index: selectedItems.length + 1 };
      setSelectedItems([...selectedItems, newItem]);
    }

    // Reset form
    resetItemForm();
  };

  // Edit item
  const handleEditItem = (index) => {
    if (index < 0 || index >= selectedItems.length) {
      console.error("Invalid index:", index);
      return;
    }

    const item = selectedItems[index];
    setSelectedItemId(item.item_id);
    setSelectedItemName(item.item_name);
    setType(item.type);
    setSize(item.size);
    setPriceType(item.price_type);
    setPrice(item.price);
    setPriceBasedOnType(item.price_based_on_type);
    setWeight(item.weight);
    setQuantity(item.quantity);
    setManufacturingRate(item.manufacturing_rate);
    setDiscount(item.discount);
    setTax(item.tax);
    setEditItemIndex(index);
  };

  // Delete item
  const handleDeleteItem = (index) => {
    if (index < 0 || index >= selectedItems.length) {
      console.error("Invalid index:", index);
      return;
    }

    const updatedItems = selectedItems.filter((_, i) => i !== index);
    const reindexedItems = updatedItems.map((item, i) => ({
      ...item,
      index: i + 1,
    }));
    setSelectedItems(reindexedItems);
    if (editItemIndex === index) {
      setEditItemIndex(null);
      resetItemForm();
    }
  };

  // Reset item form
  const resetItemForm = () => {
    setSelectedItemId("");
    setSelectedItemName("");
    setType("cutting");
    setSize("");
    setPriceType("gram");
    setPrice(0);
    setPriceBasedOnType(0);
    setWeight(0);
    setQuantity(1);
    setManufacturingRate(0);
    setDiscount(0);
    setTax(0);
  };

  // Reset all form
  const resetForm = () => {
    setPermissionNumber("");
    setDate(new Date().toISOString().split("T")[0]);
    setPaymentMethod("");
    setPaymentStatus("credit");
    setPaid(0);
    setSelectedClientId("");
    setSelectedClient(null);
    setEditMode(false);
    setCurrentEditId(null);
    resetItemForm();
  };

  // Handle payment status change
  const handlePaymentStatusChange = (e) => {
    const status = e.target.value;
    setPaymentStatus(status);

    // If payment is done, set paid amount to total price
    if (status === "done") {
      const total = selectedItems.reduce(
        (sum, item) => sum + item.total_price,
        0
      );
      setPaid(total);
    }
  };

  // Submit form
  const sendData = async () => {
    // تحقق من أن selectedItems تحتوي على عناصر
    if (selectedItems.length === 0) {
      alert("الرجاء إضافة عناصر على الأقل");
      return;
    }

    // تأكد من أن جميع العناصر لديها item_id
    const invalidItems = selectedItems.filter(
      (item) => !item.item_id || item.item_id === ""
    );
    if (invalidItems.length > 0) {
      alert(
        "بعض العناصر لا تحتوي على معرف صنف صالح. الرجاء إعادة إضافة العناصر."
      );
      return;
    }

    if (!selectedClientId) {
      alert("الرجاء اختيار عميل");
      return;
    }

    try {
      setLoading(true);
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");

      const payload = {
        client_id: selectedClientId,
        permission_number: permissionNumber,
        date: date,
        payment_status: paymentStatus, // 'credit' أو 'done'
        paid: parseFloat(paid) || 0,
        payment_method: paymentMethod,
        items: selectedItems.map((item) => ({
          type: item.type,
          item_id: item.item_id,
          size: item.size,
          price_type: item.price_type,
          price: item.price,
          price_based_on_type: item.price_based_on_type,
          weight: item.weight,
          quantity: item.quantity,
          total_weight: item.total_weight,
          manufacturing_rate: item.manufacturing_rate,
          discount: item.discount,
          tax: item.tax,
          price_of_tax: item.price_of_tax,
          total_price: item.total_price,
          total_price_b: item.total_price_b,
        })),
      };

      const url = editMode
        ? `${API_URL}/delivery-note/updateDelivery/${currentEditId}`
        : `${API_URL}/delivery-note/store`;

      const response = await fetch(url, {
        method: editMode ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.status) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
        fetchDeliveries();
        setOpen(false);
        resetForm();
            setSelectedItems([]);

      } else {
        alert(data.message || "حدث خطأ في الحفظ");
      }
    } catch (error) {
      console.error("Error saving delivery:", error);
      alert("حدث خطأ في الحفظ");
    } finally {
      setLoading(false);
    }
  };

  // View details
  const handleViewDetails = (delivery) => {
    setSelectedDeliveryDetails(delivery);
    setOpenDetails(true);
  };

  // Edit delivery
  const handleEdit = (delivery) => {
    setEditMode(true);
    setCurrentEditId(delivery.permission_number);
    setPermissionNumber(delivery.permission_number);
    setDate(formatDateTim(delivery.date));
    setPaymentMethod(delivery.payment?.method || "");
    setPaymentStatus(delivery.payment?.status || "credit");
    setPaid(delivery.payment?.paid || 0);
    setSelectedClientId(delivery.client?.id || "");
    setSelectedClient(delivery.client || null);

    // Format items for editing
    const formattedItems = delivery.items.map((item, index) => ({
      index: index + 1,
      item_id: item.item?.id || item.item_id,
      item_name: item.item?.name || "غير محدد",
      type: item.type,
      size: item.size,
      price_type: item.price_type,
      price: item.price,
      price_based_on_type: item.price_based_on_type || item.price,
      weight: item.weight,
      quantity: item.quantity,
      total_weight: item.total_weight,
      manufacturing_rate: item.manufacturing_rate,
      discount: item.discount,
      tax: item.tax,
      price_of_tax: item.price_of_tax || 0,
      total_price: item.total_price,
      total_price_b: item.total_price_b || item.total_price,
    }));

    setSelectedItems(formattedItems);
    setOpen(true);
  };

  // Delete delivery
  const handleDeleteClick = (delivery) => {
    setSelectedDeliveryDetails(delivery);
    setOpenDelete(true);
  };

  const handleDelete = async () => {
    if (!selectedDeliveryDetails) return;

    try {
      setLoading(true);
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");
      const response = await fetch(
        `${API_URL}/delivery-note/deleteDelivery/${
          selectedDeliveryDetails.id ||
          selectedDeliveryDetails.permission_number
        }`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.status) {
        setSuccessEdit(true);
        setTimeout(() => setSuccessEdit(false), 3000);
        fetchDeliveries();
        setOpenDelete(false);
      } else {
        alert(data.message || "حدث خطأ في الحذف");
      }
    } catch (error) {
      console.error("Error deleting delivery:", error);
      alert("حدث خطأ في الحذف");
    } finally {
      setLoading(false);
    }
  };

  // Approve delivery
  const handleApprove = async (permissionNumber) => {
    try {
      setLoading(true);
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");
      const response = await fetch(
        `${API_URL}/delivery-note/approveDelivery/${permissionNumber}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.status) {
        setSuccessEdit(true);
        setTimeout(() => setSuccessEdit(false), 3000);
        fetchDeliveries();
      } else {
        alert(data.message || "حدث خطأ في الموافقة");
      }
    } catch (error) {
      console.error("Error approving delivery:", error);
      alert("حدث خطأ في الموافقة");
    } finally {
      setLoading(false);
    }
  };

  // Reject delivery
  const handleReject = async (permissionNumber) => {
    try {
      setLoading(true);
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");
      const response = await fetch(
        `${API_URL}/delivery-note/rejectDelivery/${permissionNumber}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.status) {
        setSuccessEdit(true);
        setTimeout(() => setSuccessEdit(false), 3000);
        fetchDeliveries();
      } else {
        alert(data.message || "حدث خطأ في الرفض");
      }
    } catch (error) {
      console.error("Error rejecting delivery:", error);
      alert("حدث خطأ في الرفض");
    } finally {
      setLoading(false);
    }
  };

  // Reset filters
  const handleResetFilters = () => {
    setItemNumberFilter("");
    setItemNameFilter("");
    setCartonTypeFilter("");
    setDateFilter("");
    setFilteredDeliveries(deliveries);
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchClients();
    fetchDeliveries();
  }, []);

  return (
    <div>
      <Layout />

      <Operations
        tableData={filteredDeliveries.slice((page - 1) * limit, page * limit)}
        columns={columns}
        title="اذن التسليم"
        icon={<DeliverypermitIcon />}
        actions={
          <>
            <button
              className="buttonglobal bluebutton"
              onClick={() => {
                resetForm();
                setOpen(true);
              }}
              disabled={loading}
            >
              إضافة جديد
            </button>
          </>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label htmlFor="">رقم الإذن</label>
                <input
                  type="text"
                  placeholder="ابحث"
                  value={itemNumberFilter}
                  onChange={(e) => setItemNumberFilter(e.target.value)}
                />
              </div>
              <div className="filter">
                <label htmlFor="">اسم العميل</label>
                <input
                  type="text"
                  placeholder="ابحث"
                  value={itemNameFilter}
                  onChange={(e) => setItemNameFilter(e.target.value)}
                />
              </div>
              <div className="filter">
                <label htmlFor="">التاريخ</label>
                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                />
              </div>
            </div>
            <div className="SC">
              <button
                style={{ backgroundColor: "#62b7e5" }}
                className="operabut"
                onClick={handleResetFilters}
                disabled={loading}
              >
                <ClearIcon />
              </button>
            </div>
          </div>
        }
      />

      {/* Main table */}
      <TableView
        tableId="table-to-print"
        columns={columns}
        data={filteredDeliveries.slice((page - 1) * limit, page * limit)}
        page={page}
        total={filteredDeliveries.length}
        limit={limit}
        onPageChange={(p) => setPage(p)}
        actions={actions}
        emptyMessage="لا توجد بيانات متاحة"
      />

      {/* Add/Edit Modal */}
      <MainModal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          resetForm();
        }}
        title={editMode ? "تعديل إذن التسليم" : "إضافة إذن تسليم جديد"}
        icon={<Add />}
      >
        <form
          className="formdliever"
          onSubmit={(e) => {
            e.preventDefault();
            sendData();
          }}
        >
          <div className="one">
            {/* معلومات العملية */}
            <div className="part2">
              <h5 className="htitle">معلومات العملية</h5>
              <div className="lables">
                <div className="lable full">
                  <label>رقم الإذن</label>
                  <input
                    type="text"
                    value={permissionNumber}
                    onChange={(e) => setPermissionNumber(e.target.value)}
                    required
                  />
                </div>
                <div className="lable full">
                  <label>التاريخ</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            {/* معلومات الدفع */}
            <div className="part2">
              <h5 className="htitle">معلومات الدفع</h5>
              <div className="lables">
                <div className="lable full">
                  <label>حالة الدفع</label>
                  <select
                    value={paymentStatus}
                    onChange={handlePaymentStatusChange}
                    required
                  >
                    <option value="credit">ائتمان (لم يتم الدفع)</option>
                    <option value="done">تم الدفع</option>
                  </select>
                </div>
                <div className="lable full">
                  <label>طريقة الدفع</label>
                  <select
                    className="full"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    required
                  >
                    <option value="">اختر طريقة الدفع</option>
                    <option value="deposit">ايداع</option>
                    <option value="cash">نقدي</option>
                    <option value="cheque">شيك</option>
                  </select>
                </div>
                <div className="lable full">
                  <label>المدفوع</label>
                  <input
                    type="number"
                    step="0.01"
                    value={paid}
                    onChange={(e) => setPaid(e.target.value)}
                    required
                    disabled={paymentStatus === "done"}
                  />
                  {paymentStatus === "done" && (
                    <small style={{ color: "#666", fontSize: "12px" }}>
                      سيتم تعبئة هذا الحقل تلقائياً عند اختيار "تم الدفع"
                    </small>
                  )}
                </div>
              </div>
            </div>
          </div>
          <br />

          {/* تفاصيل العميل */}
          <div className="tow">
            <h5 className="htitle">تفاصيل العميل</h5>
            <div className="lable full">
              <select
                value={selectedClientId}
                onChange={handleSelectClient}
                required
              >
                <option value="" disabled>
                  اختر العميل
                </option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.name}
                  </option>
                ))}
              </select>
            </div>
            {selectedClient && (
              <div className="details">
                <div className="user">
                  <ClientsIcon />
                  <LableData
                    head="اجمالي المبيعات"
                    data={selectedClient.sales_count}
                  />
                </div>
                <div className="user">
                  <ClientsIcon />
                  <LableData
                    head="اجمالي مبلغ المبيعات"
                    data={selectedClient.sales_total}
                  />
                </div>
                <div className="user">
                  <ClientsIcon />
                  <LableData
                    head="اجمالي المشتريات"
                    data={selectedClient.purchase_count}
                  />
                </div>
                <div className="user">
                  <ClientsIcon />
                  <LableData
                    head="اجمالي مبلغ المشتريات"
                    data={selectedClient.purchase_total}
                  />
                </div>
                <div className="user">
                  <ClientsIcon />
                  <LableData
                    head="المتبقي"
                    data={selectedClient.total_remaining_debt}
                  />
                </div>
                <div className="user">
                  <ClientsIcon />
                  <LableData
                    head="مدين / دائن"
                    data={selectedClient.has_debt ? "يوجد دين" : "لا يوجد دين"}
                  />
                </div>
              </div>
            )}
          </div>
          <br />

          {/* معلومات الاصناف */}
          <div className="three">
            <h5 className="htitle">معلومات الاصناف</h5>
            <div>
              <div className="lables">
                <div className="lable full">
                  <label>الصنف</label>
                  <select
                    value={selectedItemId}
                    onChange={handleSelectItem}
                    required
                  >
                    <option value="" disabled>
                      اختر الصنف
                    </option>
                    {recommendations.recommended.length > 0 && (
                      <optgroup label="الموصى بها">
                        {recommendations.recommended.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name}
                          </option>
                        ))}
                      </optgroup>
                    )}
                    {recommendations.others.length > 0 && (
                      <optgroup label="أخرى">
                        {recommendations.others.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name}
                          </option>
                        ))}
                      </optgroup>
                    )}
                    {recommendations.recommended.length === 0 &&
                      recommendations.others.length === 0 && (
                        <option value="" disabled>
                          لا توجد أصناف متاحة
                        </option>
                      )}
                  </select>
                </div>
                <div className="lable full">
                  <label>النوع</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    required
                  >
                    <option value="cutting">مقصوص</option>
                    <option value="package">لفة</option>
                  </select>
                </div>
                <div className="lable full">
                  <label>المقاس</label>
                  <input
                    type="text"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    required
                  />
                </div>
              </div>
              <br />

              <div className="lables">
                <div className="lable full">
                  <label>نوع السعر</label>
                  <select
                    value={priceType}
                    onChange={(e) => setPriceType(e.target.value)}
                    required
                  >
                    <option value="ton">طن</option>
                    <option value="roll">رول</option>
                  </select>
                </div>
                <div className="lable full">
                  <label>السعر حسب النوع</label>
                  <input
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>
                <div className="lable full">
                  <label>الوزن (للقطعة)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                  />
                </div>
              </div>
              <br />

              <div className="lables">
                <div className="lable full">
                  <label>العدد</label>
                  <input
                    type="number"
                    step="0.01"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    required
                  />
                </div>
                <div className="lable full">
                  <label>نسبة المصنعية %</label>
                  <input
                    type="number"
                    step="0.01"
                    max="0.9"
                    value={manufacturingRate}
                    onChange={(e) => {
                      let v = parseFloat(e.target.value);

                      if (v > 0.9) v = 0.9; // منع أي قيمة أكبر من 0.9
                      if (v < 0 || isNaN(v)) v = 0; // منع القيم السالبة

                      setManufacturingRate(v);
                    }}
                  />
                </div>
                <div className="lable full">
                  <label>الخصم %</label>
                  <input
                    type="number"
                    step="0.01"
                    value={discount}
                    max="0.9"
                    onChange={(e) => {
                      let v = parseFloat(e.target.value);

                      if (v > 0.9) v = 0.9; // منع أي قيمة أكبر من 0.9
                      if (v < 0 || isNaN(v)) v = 0; // منع القيم السالبة

                      setDiscount(v);
                    }}
                  />
                </div>
                <div className="lable full">
                  <label>الضريبة %</label>
                  <input
                    type="number"
                    step="0.1"
                    max="0.9"
                    value={tax}
                    onChange={(e) => {
                      let v = parseFloat(e.target.value);

                      if (v > 0.9) v = 0.9; // منع أي قيمة أكبر من 0.9
                      if (v < 0 || isNaN(v)) v = 0; // منع القيم السالبة

                      setTax(v);
                    }}
                  />
                </div>
              </div>
              <br />

              <div className="lables">
                <div className="lable full">
                  <label>قيمة الضريبة</label>
                  <input
                    type="number"
                    step="0.01"
                    value={priceOfTax}
                    readOnly
                  />
                </div>
                <div className="lable full">
                  <label>الوزن الإجمالي</label>
                  <input
                    type="number"
                    step="0.01"
                    value={totalWeight}
                    readOnly
                  />
                </div>
                <div className="lable full">
                  <label>السعر الإجمالي</label>
                  <input
                    type="number"
                    step="0.01"
                    value={totalPrice}
                    readOnly
                  />
                </div>
              </div>
              <br />

              <div className="tablesales full">
                <div className="buttonsfour">
                  <button
                    type="button"
                    className="buttonglobal bluebutton"
                    onClick={handleAddItem}
                    disabled={loading}
                  >
                    {editItemIndex !== null ? "تحديث العنصر" : "إضافة"}
                  </button>
                  {editItemIndex !== null && (
                    <button
                      type="button"
                      className="buttonglobal redbutton"
                      onClick={() => {
                        setEditItemIndex(null);
                        resetItemForm();
                      }}
                      style={{ marginRight: "10px" }}
                    >
                      إلغاء التعديل
                    </button>
                  )}
                </div>
                <br />

                <TableView
                  tableId="items-table"
                  columns={columns2}
                  data={selectedItems.map((item, idx) => ({
                    ...item,
                    originalIndex: idx, // حفظ الفهرس الأصلي
                  }))}
                  page={1}
                  total={selectedItems.length}
                  limit={10}
                  onPageChange={(p) => setPage(p)}
                  actions={actions2}
                  emptyMessage="لا توجد عناصر مضافة"
                />
              </div>
            </div>
          </div>

          <div className="save">
            <button
              onClick={(e) => {
                e.preventDefault();
                sendData();
              }}
              className="buttonglobal bluebutton"
              disabled={loading}
            >
              {loading
                ? "جاري الحفظ..."
                : editMode
                ? "تحديث الإذن"
                : "حفظ الإذن"}
            </button>
          </div>
        </form>
      </MainModal>

      {/* Details Modal */}
      <MainModal
        isOpen={openDetails}
        onClose={() => setOpenDetails(false)}
        title="تفاصيل إذن التسليم"
        icon={<DetailsItems />}
      >
        {selectedDeliveryDetails && (
          <div style={{ padding: "20px" }}>
            <div style={{ marginBottom: "20px" }}>
              <div className="htitle">معلومات الإذن</div>
              <label>
                <strong>رقم الإذن:</strong>{" "}
                {selectedDeliveryDetails.permission_number}
              </label>
              <label>
                <strong>التاريخ:</strong>{" "}
                {formatDateTim(selectedDeliveryDetails.date)}
              </label>
              <label>
                <strong>العميل:</strong> {selectedDeliveryDetails.client?.name}
              </label>
              <label>
                <strong>حالة الموافقة:</strong>{" "}
                {selectedDeliveryDetails.approval_status === "pending"
                  ? "قيد الانتظار"
                  : selectedDeliveryDetails.approval_status === "approved"
                  ? "مقبول"
                  : "مرفوض"}
              </label>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <div className="htitle">معلومات الدفع</div>
              <label>
                <strong>حالة الدفع:</strong>{" "}
                {selectedDeliveryDetails.payment?.status === "credit"
                  ? "ائتمان"
                  : selectedDeliveryDetails.payment?.status === "done"
                  ? "تم الدفع"
                  : "غير محدد"}
              </label>
              <label>
                <strong>طريقة الدفع:</strong>{" "}
                {selectedDeliveryDetails.payment?.method}
              </label>
              <label>
                <strong>المدفوع:</strong>{" "}
                {selectedDeliveryDetails.payment?.paid} 
              </label>
            </div>

            <div>
              <div className="htitle">العناصر</div>
              <TableView
                tableId="details-table"
                columns={columns2}
                data={selectedDeliveryDetails.items.map((item, index) => ({
                  index: index + 1,
                  item_name: item.item?.name || "غير محدد",
                  type: item.type,
                  size: item.size,
                  price_type: item.price_type,
                  price: item.price,
                  weight: item.weight,
                  quantity: item.quantity,
                  total_weight: item.total_weight,
                  manufacturing_rate: item.manufacturing_rate,
                  discount: item.discount,
                  tax: item.tax,
                  total_price: item.total_price,
                }))}
                page={1}
                total={selectedDeliveryDetails.items.length}
                limit={10}
                onPageChange={() => {}}
              />
            </div>
          </div>
        )}
      </MainModal>

      {/* Success Messages */}
      {success && <Success message="تم إضافة إذن التسليم بنجاح" />}
      {successedit && <SuccessEdite message="تم تنفيذ العملية بنجاح" />}

      {/* Delete Confirmation */}
      <Delete
        isOpen={openDelete}
        onClose={() => setOpenDelete(false)}
        onConfirm={handleDelete}
        message="هل أنت متأكد من حذف إذن التسليم هذا؟"
      />
    </div>
  );
};

export default DeliveryPermit;
