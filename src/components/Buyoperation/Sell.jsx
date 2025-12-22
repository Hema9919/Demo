

import "./Buy.css";
import { useState, useEffect } from "react";
import { ClientsIcon, DeleteIcon, EdittIcon, Add } from "../icons/icons";
import LableData from "../Subcomponents/LableData";
import TableView from "../Subcomponents/TableView";
import MainModal from "../MainModelP";
import Success from "../Subcomponents/Success";

const Sell = () => {
  const API_URL = "https://backendthree.mansourpack.com/api";
  
  // States for form
  const [permissionNumber, setPermissionNumber] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("credit");
  const [paid, setPaid] = useState(0);
  
  // Client states
  const [clients, setClients] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState("");
  const [selectedClient, setSelectedClient] = useState(null);
  
  // Recommendations
  const [recommendations, setRecommendations] = useState({
    recommended: [],
    others: [],
  });
  
  // Selected items
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedItemId, setSelectedItemId] = useState("");
  const [selectedItemName, setSelectedItemName] = useState("");
  
  // Item form states
  const [type, setType] = useState("cutting");
  const [size, setSize] = useState("");
  const [priceType, setPriceType] = useState("roll");
  const [price, setPrice] = useState(0);
  const [priceBasedOnType, setPriceBasedOnType] = useState(0);
  const [weight, setWeight] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [manufacturingRate, setManufacturingRate] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [tax, setTax] = useState(0);
  
  // Calculated states
  const [totalWeight, setTotalWeight] = useState(0);
  const [priceOfTax, setPriceOfTax] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalPriceB, setTotalPriceB] = useState(0);
  
  // Edit states
  const [editItemIndex, setEditItemIndex] = useState(null);
  const [openEdit, setOpenEdit] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 10;

  // Fetch clients
  useEffect(() => {
    const fetchClients = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_URL}/client/index`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (data.data) {
          setClients(data.data);
        }
      } catch (err) {
        console.error("Error fetching clients:", err);
      }
    };
    fetchClients();
  }, []);

  // Fetch recommendations when client changes
  useEffect(() => {
    if (!selectedClientId) {
      setRecommendations({ recommended: [], others: [] });
      return;
    }

    const fetchRecommendations = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          `${API_URL}/client/recommendation/${selectedClientId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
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
        setRecommendations({ recommended: [], others: [] });
      }
    };
    fetchRecommendations();
  }, [selectedClientId]);

  // Calculate totals
  // const calculateTotals = () => {
  //   const weightNum = parseFloat(weight) || 0;
  //   const quantityNum = parseFloat(quantity) || 0;
  //   const priceNum = parseFloat(price) || 0;
    
  //   // Calculate total weight
  //   const calculatedTotalWeight = weightNum * quantityNum;
  //   setTotalWeight(calculatedTotalWeight);
    
  //   // Calculate total price based on price type
  //   let calculatedTotalPrice = 0;
  //   if (priceType === "ton") {
  //     calculatedTotalPrice = priceNum * calculatedTotalWeight;
  //   } else {
  //     calculatedTotalPrice = priceNum * quantityNum;
  //   }
    
  //   // Store price before discounts/tax
  //   setTotalPriceB(calculatedTotalPrice);
    
  //   // Apply manufacturing rate
  //   const manufacturingRateNum = parseFloat(manufacturingRate) || 0;
  //   if (manufacturingRateNum > 0) {
  //     calculatedTotalPrice += (calculatedTotalPrice * manufacturingRateNum);
  //   }
    
  //   // Apply discount
  //   const discountNum = parseFloat(discount) || 0;
  //   if (discountNum > 0) {
  //     calculatedTotalPrice -= (calculatedTotalPrice * discountNum);
  //   }
    
  //   // Apply tax
  //   const taxNum = parseFloat(tax) || 0;
  //   let taxAmount = 0;
  //   if (taxNum > 0) {
  //     taxAmount = (calculatedTotalPrice * taxNum) / 100;
  //     setPriceOfTax(taxAmount);
  //     calculatedTotalPrice += taxAmount;
  //   } else {
  //     setPriceOfTax(0);
  //   }
    
  //   setTotalPrice(calculatedTotalPrice);
  // };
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

  // Recalculate when dependencies change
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
    const allItems = [...recommendations.recommended, ...recommendations.others];
    const selectedItem = allItems.find((item) => item.id == itemId);
    if (selectedItem && selectedItem.price) {
      setPrice(selectedItem.price);
      setPriceBasedOnType(selectedItem.price);
    }
  };

  // Add item to list
  const handleAddItem = () => {
    if (!selectedItemId) {
      setError("الرجاء اختيار صنف");
      return;
    }

    if (!quantity || parseFloat(quantity) <= 0) {
      setError("العدد يجب أن يكون أكبر من صفر");
      return;
    }

    const itemData = {
      item_id: selectedItemId,
      item_name: selectedItemName,
      type: type,
      size: size,
      price_type: priceType === "ton" ? "السعر بالطن" : "رابطة او رول",
      price: parseFloat(price) || 0,
      price_based_on_type: parseFloat(priceBasedOnType) || 0,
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
      updatedItems[editItemIndex] = { 
        ...itemData, 
        index: editItemIndex + 1,
        name: selectedItemName 
      };
      setSelectedItems(updatedItems);
      setEditItemIndex(null);
    } else {
      // Add new item
      const newItem = { 
        ...itemData, 
        index: selectedItems.length + 1,
        name: selectedItemName 
      };
      setSelectedItems([...selectedItems, newItem]);
    }

    // Reset form
    resetItemForm();
    setError(null);
  };

  // Edit item
  const handleEditItem = (index) => {
    if (index < 0 || index >= selectedItems.length) return;

    const item = selectedItems[index];
    setSelectedItemId(item.item_id);
    setSelectedItemName(item.item_name);
    setType(item.type);
    setSize(item.size);
    setPriceType(item.price_type === "السعر بالطن" ? "ton" : "roll");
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
    setPriceType("roll");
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
    setSelectedItems([]);
    resetItemForm();
    setError(null);
  };

  // Handle payment status change
  const handlePaymentStatusChange = (e) => {
    const status = e.target.value;
    setPaymentStatus(status);

    // If payment is done, set paid amount to total price
    if (status === "done") {
      const total = selectedItems.reduce(
        (sum, item) => sum + (parseFloat(item.total_price) || 0),
        0
      );
      setPaid(total);
    }
  };

  // Calculate total of all items
  const calculateTotalPriceAllItems = () => {
    return selectedItems.reduce(
      (sum, item) => sum + (parseFloat(item.total_price) || 0),
      0
    );
  };

  // Send data to API
  const sendData = async () => {
    if (selectedItems.length === 0) {
      setError("يجب إضافة عناصر على الأقل");
      return;
    }

    if (!selectedClientId) {
      setError("يجب اختيار عميل");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setError("TOKEN غير موجود، الرجاء تسجيل الدخول.");
      return;
    }

    try {
      setLoading(true);
      
      // Prepare items data
      const finalItems = selectedItems.map((item) => ({
        item_id: parseInt(item.item_id) || 0,
        type: item.type || null,
        size: item.size || null,
        price_type: item.price_type || null,
        price: parseFloat(item.price) || 0,
        price_based_on_type: parseFloat(item.price_based_on_type) || 0,
        weight: parseFloat(item.weight) || 0,
        quantity: parseFloat(item.quantity) || 0,
        manufacturing_rate: parseFloat(item.manufacturing_rate) || 0,
        discount: parseFloat(item.discount) || 0,
        tax: parseFloat(item.tax) || 0,
        price_of_tax: parseFloat(item.price_of_tax) || 0,
        total_weight: parseFloat(item.total_weight) || 0,
        total_price: parseFloat(item.total_price) || 0,
        total_price_b: parseFloat(item.total_price_b) || 0,
      }));

      // Prepare main data
      const data = {
        client_id: parseInt(selectedClientId) || 0,
        permission_number: permissionNumber || null,
        date: date || null,
        payment_method: paymentMethod || null,
        payment_status: paymentStatus === "done" ? "done" : "credit",
        paid: parseFloat(paid) || 0,
        items: finalItems,
      };

      console.log("Sending data:", data);

      const response = await fetch(`${API_URL}/sale/store`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setSuccess(true);
        setError(null);
        
        // Reset form
        resetForm();
        
        setTimeout(() => setSuccess(false), 3000);
      } else {
        let errorMessage = result.message || `خطأ ${response.status}: ${response.statusText}`;
        if (result.errors) {
          const errorsArray = Object.entries(result.errors)
            .map(([field, msgs]) => `${field}: ${msgs.join(", ")}`)
            .join("\n");
          errorMessage += `\nتفاصيل الأخطاء:\n${errorsArray}`;
        }
        setError(errorMessage);
      }
    } catch (err) {
      console.error("خطأ بالاتصال بالسيرفر:", err);
      setError("خطأ بالاتصال بالسيرفر: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Table columns for items
  const columns = [
    { label: "#", key: "index" },
    { label: "الصنف", key: "name" },
    { label: "النوع", key: "type" },
    // { label: "المقاس", key: "size" },
    { label: "نوع السعر", key: "price_type" },
    { label: "السعر", key: "price" },
    { label: "الوزن", key: "weight" },
    { label: "العدد", key: "quantity" },
    { label: "إجمالي الوزن", key: "total_weight" },
    { label: "نسبة المصنعية", key: "manufacturing_rate" },
    { label: "الخصم", key: "discount" },
    { label: "الضريبة", key: "tax" },
    { label: "قيمة الضريبة", key: "price_of_tax" },
    { label: "إجمالي السعر", key: "total_price" },
  ];

  // Actions for items table
  const actions = [
    (row) => (
      <span onClick={() => handleEditItem(row.originalIndex)} title="تعديل">
        <EdittIcon style={{ cursor: "pointer", marginRight: "10px" }} />
      </span>
    ),
    (row) => (
      <span onClick={() => handleDeleteItem(row.originalIndex)} title="حذف">
        <DeleteIcon style={{ cursor: "pointer" }} />
      </span>
    ),
  ];

  return (
    <div className="buy">
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
      
      <form onSubmit={(e) => e.preventDefault()}>
        {/* معلومات العملية */}
        <div className="one">
          <div className="part1">
            <h5 className="htitle">معلومات العملية</h5>
            <div className="lables">
              <div className="lable full">
                <label>رقم الاذن</label>
                <input
                  type="text"
                  value={permissionNumber}
                  onChange={(e) => setPermissionNumber(e.target.value)}
                />
              </div>
              <div className="lable full">
                <label>التاريخ</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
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
                >
                  <option value="credit">ائتمان (لم يتم الدفع)</option>
                  <option value="done">تم الدفع</option>
                </select>
              </div>
              <div className="lable full">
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
              </div>
              <div className="lable full">
                <label>المدفوع</label>
                <input
                  type="number"
                  step="0.01"
                  value={paid}
                  onChange={(e) => setPaid(e.target.value)}
                  disabled={paymentStatus === "done"}
                />
                {paymentStatus === "done" && (
                  <small className="helper-text">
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
                <LableData head="الاسم" data={selectedClient.name} />
              </div>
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
        <div className="four">
          <h5 className="htitle">معلومات الاصناف</h5>
          <div>
            <div className="lables">
              <div className="lable full">
                <label>الصنف</label>
                <select
                  value={selectedItemId}
                  onChange={handleSelectItem}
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
                >
                  <option value="roll">رابطة او رول</option>
                  <option value="ton">السعر بالطن</option>
                </select>
              </div>
              <div className="lable full">
                <label>السعر حسب النوع</label>
                <input
                  type="number"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
              <div className="lable full">
                <label>الوزن (للقطعة)</label>
                <input
                  type="number"
                  step="0.01"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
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
                />
              </div>
              <div className="lable full">
                <label>نسبة المصنعية %</label>
                <input
                  type="number"
                  step="0.01"
                  value={manufacturingRate}
                  onChange={(e) => {
                    let v = parseFloat(e.target.value);
                    if (v > 0.9) v = 0.9;
                    if (v < 0 || isNaN(v)) v = 0;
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
                  onChange={(e) => {
                    let v = parseFloat(e.target.value);
                    if (v > 0.9) v = 0.9;
                    if (v < 0 || isNaN(v)) v = 0;
                    setDiscount(v);
                  }}
                />
              </div>
              <div className="lable full">
                <label>الضريبة %</label>
                <input
                  type="number"
                  step="0.1"
                  value={tax}
                  onChange={(e) => {
                    let v = parseFloat(e.target.value);
                    if (v > 0.9) v = 0.9;
                    if (v < 0 || isNaN(v)) v = 0;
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
                columns={columns}
                data={selectedItems.map((item, idx) => ({
                  ...item,
                  originalIndex: idx,
                }))}
                page={page}
                total={selectedItems.length}
                limit={limit}
                onPageChange={(p) => setPage(p)}
                actions={actions}
                emptyMessage="لا توجد عناصر مضافة"
              />
            </div>
          </div>
        </div>

        {/* Totals summary */}
        {/* <div className="summary">
          <h5 className="htitle">الإجماليات</h5>
          <div className="totals">
            <div className="total-item">
              <span>إجمالي قيمة الفاتورة:</span>
              <strong>{calculateTotalPriceAllItems().toFixed(2)}</strong>
            </div>
            <div className="total-item">
              <span>المدفوع:</span>
              <strong>{parseFloat(paid || 0).toFixed(2)}</strong>
            </div>
            <div className="total-item">
              <span>المتبقي:</span>
              <strong>
                {(calculateTotalPriceAllItems() - parseFloat(paid || 0)).toFixed(2)}
              </strong>
            </div>
          </div>
        </div> */}

        <div className="save">
          <button
            type="button"
            className="buttonglobal bluebutton"
            onClick={sendData}
            disabled={loading}
          >
            {loading ? "جاري الحفظ..." : "حفظ الفاتورة"}
          </button>
        </div>
      </form>

      {success && <Success />}
    </div>
  );
};

export default Sell;