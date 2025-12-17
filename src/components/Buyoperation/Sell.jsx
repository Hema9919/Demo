import "./Buy.css";
import { ClientsIcon } from "../icons/icons";
import LableData from "../Subcomponents/LableData";
import { useState, useEffect } from "react";
import Success from "../Subcomponents/Success";
import { DeleteIcon, EdittIcon, Add } from "../icons/icons";
import TableView from "../Subcomponents/TableView";
import MainModal from "../MainModelP";

const Sell = () => {
  const [responseData, setResponseData] = useState(null);
  const [error, setError] = useState(null);
  const token = localStorage.getItem("token");
  const [success, setSuccess] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [permissionNumber, setPermissionNumber] = useState("");
  const [date, setDate] = useState("");
  const [paid, setPaid] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [size, setSize] = useState("");
  const [pricetype, setPricetype] = useState("");
  const [price, setPrice] = useState("");
  const [priceBasedOnType, setPriceBasedOnType] = useState("");
  const [weight, setWeight] = useState("");
  const [quantity, setQuantity] = useState("");
  const [manufacturingrate, setManufacturingrate] = useState("");
  const [discount, setDiscount] = useState("");
  const [tax, setTax] = useState("");
  const [priceOfTax, setPriceOfTax] = useState("");
  // const [remainingAmount, setRemainingAmount] = useState("");
  // const [itemPaymentMethod, setItemPaymentMethod] = useState("");
  const [type, setType] = useState("");

  /*جلب بيانات العميل */
  const [clients, setClients] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState("");
  const [selectedClient, setSelectedClient] = useState(null);

  // جلب بيانات العملاء من API
  useEffect(() => {
    const fetchClients = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          "https://backendthree.mansourpack.com/api/client/index",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();
        setClients(data.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchClients();
  }, []);

  // تغيير العميل المختار
  const handleSelectClient = (e) => {
    const id = e.target.value;
    setSelectedClientId(id);

    const client = clients.find((c) => c.id == id);
    setSelectedClient(client);
  };

  /*جلب الاصناف */
  const [recommendations, setRecommendations] = useState({
    recommended: [],
    others: [],
  });
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [selectedItemName, setSelectedItemName] = useState("");

  useEffect(() => {
    if (!selectedClientId) return;

    const fetchRecommendations = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          `https://backendthree.mansourpack.com/api/client/recommendation/${selectedClientId}`,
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
        console.error(err);
      }
    };

    fetchRecommendations();
  }, [selectedClientId]);

  /*الاضافة في اللوكال استورتج*/
  const handleAddItem = () => {
    // تحقق من البيانات المطلوبة قبل الإضافة
    if (!selectedItemId || !selectedItemName) {
      setError("يجب اختيار صنف أولاً");
      return;
    }

    if (!quantity || parseFloat(quantity) <= 0) {
      setError("العدد يجب أن يكون أكبر من صفر");
      return;
    }

    let itemName = selectedItemName || "";

    if (!itemName) {
      const selectedObject =
        recommendations.recommended.find(
          (i) => String(i.id) === String(selectedItemId)
        ) ||
        recommendations.others.find(
          (i) => String(i.id) === String(selectedItemId)
        );
      if (selectedObject) itemName = selectedObject.name;
    }

    if (!itemName) itemName = "صنف غير معروف";

    const newItem = {
      name: itemName,
      item_id: selectedItemId,
      type: type || null,
      size: size || null,
      price_type: pricetype || null,
      price: parseFloat(price) || 0,
      price_based_on_type: parseFloat(priceBasedOnType) || 0,
      weight: parseFloat(weight) || 0,
      quantity: parseFloat(quantity) || 0,
      manufacturing_rate: parseFloat(manufacturingrate) || 0,
      discount: parseFloat(discount) || 0,
      tax: parseFloat(tax) || 0,
      price_of_tax: parseFloat(priceOfTax) || 0,
      // remaining_amount: parseFloat(remainingAmount) || 0,
      // payment_method: itemPaymentMethod || null,
    };

    const storedItems = JSON.parse(localStorage.getItem("saleItems")) || [];
    storedItems.push(newItem);
    localStorage.setItem("saleItems", JSON.stringify(storedItems));

    // افراغ الحقول
    setSelectedItemId(null);
    setSelectedItemName("");
    setSize("");
    setPricetype("");
    setPrice("");
    setPriceBasedOnType("");
    setWeight("");
    setQuantity("");
    setManufacturingrate("");
    setDiscount("");
    setTax("");
    setPriceOfTax("");
    // setRemainingAmount("");
    // setItemPaymentMethod("");
    setType("");
    setItems(storedItems);

    setError(null);

    console.log("تم إضافة عنصر جديد:", newItem);
  };

  /*عرض الداتا*/
  const [items, setItems] = useState([]);
  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("saleItems")) || [];
    setItems(storedItems);
  }, []);

  const [page, setPage] = useState(1);
  const limit = 10;

  const tableData = items.map((item, idx) => {
    const price = parseFloat(item.price) || 0;
    const weight = parseFloat(item.weight) || 0;
    const quantity = parseFloat(item.quantity) || 0;
    const discount = parseFloat(item.discount) || 0;
    const tax = parseFloat(item.tax) || 0;
    const priceBasedOnType = parseFloat(item.price_based_on_type) || 0;

    // حساب الوزن الإجمالي
    const total_weight = quantity * weight;

    // حساب السعر الإجمالي
    let total_price = 0;
    let price_to_use = price;

    // استخدام price_based_on_type إذا كان متوفراً
    if (priceBasedOnType > 0) {
      price_to_use = priceBasedOnType;
    }

    if (item.price_type === "السعر بالطن") {
      total_price = total_weight * price_to_use;
    } else {
      total_price = quantity * price_to_use;
    }

    // تطبيق الخصم والضريبة
    let final_price = total_price;
    if (discount > 0) {
      final_price = total_price - discount;
    }

    if (tax > 0) {
      final_price = final_price * (1 + tax / 100);
    }

    // حساب المبلغ المتبقي
    const paid_amount = parseFloat(paid) || 0;
    const item_remaining =
      final_price - (item.payment_method === "cash" ? final_price : 0);

    return {
      ...item,
      _realIndex: idx,
      total_weight: total_weight.toFixed(2),
      total_price: final_price.toFixed(2),
      remaining_amount: item_remaining.toFixed(2),
    };
  });

  const totalPriceAfterDiscount = tableData.reduce(
    (sum, item) => sum + parseFloat(item.total_price || 0),
    0
  );

  const columns = [
    { label: "#", key: "index" },
    { label: "الصنف", key: "name" },
    { label: "النوع", key: "type" },
    { label: "المقاس", key: "size" },
    { label: "نوع السعر", key: "price_type" },
    { label: "السعر", key: "price" },
    { label: "السعر حسب النوع", key: "price_based_on_type" },
    { label: "الوزن", key: "weight" },
    { label: "العدد", key: "quantity" },
    { label: "المصنعية", key: "manufacturing_rate" },
    { label: "الخصم", key: "discount" },
    { label: "الضريبة", key: "tax" },
    { label: "قيمة الضريبة", key: "price_of_tax" },
    // { label: "المبلغ المتبقي", key: "remaining_amount" },
    // { label: "طريقة الدفع للعنصر", key: "payment_method" },
    { label: "إجمالي الوزن", key: "total_weight" },
    { label: "إجمالي السعر", key: "total_price" },
  ];

  const actions = [
    (row) => (
      <span onClick={() => handleEditItem(row._realIndex)} title="تعديل">
        <EdittIcon style={{ cursor: "pointer" }} />
      </span>
    ),
    (row) => (
      <span onClick={() => handleDeleteItem(row._realIndex)} title="حذف">
        <DeleteIcon style={{ cursor: "pointer" }} />
      </span>
    ),
  ];

  /*حذف*/
  const handleDeleteItem = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
    localStorage.setItem("saleItems", JSON.stringify(updatedItems));
  };

  /*تعديل*/
  const [editingItem, setEditingItem] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);

  const handleEditItem = (index) => {
    setEditingItem(items[index] ? { ...items[index] } : null);
    setEditingIndex(index);
    setOpenEdit(true);
  };

  const handleSaveEdit = () => {
    if (editingIndex === null || editingItem === null) {
      setOpenEdit(false);
      return;
    }
    const updatedItems = [...items];
    updatedItems[editingIndex] = editingItem;
    setItems(updatedItems);
    localStorage.setItem("saleItems", JSON.stringify(updatedItems));
    setEditingItem(null);
    setEditingIndex(null);
    setOpenEdit(false);
  };

  const sendData = async () => {
    const url = "https://backendthree.mansourpack.com/api/sale/store";

    if (!token) {
      console.error("TOKEN غير موجود!");
      setError("TOKEN غير موجود، الرجاء تسجيل الدخول.");
      return;
    }

    if (!selectedClientId || selectedClientId === "") {
      setError("يجب اختيار عميل");
      return;
    }

    if (tableData.length === 0) {
      setError("يجب إضافة عناصر على الأقل");
      return;
    }

    const finalItems = tableData.map((item) => {
      const baseItem = {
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
        // remaining_amount: parseFloat(item.remaining_amount) || 0,
        // payment_method: item.payment_method || null,
      };

      // إعادة حساب القيم للتأكد
      const total_weight =
        (parseFloat(item.quantity) || 0) * (parseFloat(item.weight) || 0);
      let price_to_use = parseFloat(item.price) || 0;

      if (parseFloat(item.price_based_on_type) > 0) {
        price_to_use = parseFloat(item.price_based_on_type);
      }

      let total_price = 0;
      if (item.price_type === "السعر بالطن") {
        total_price = total_weight * price_to_use;
      } else {
        total_price = (parseFloat(item.quantity) || 0) * price_to_use;
      }

      const discountVal = parseFloat(item.discount) || 0;
      const taxVal = parseFloat(item.tax) || 0;
      let final_price = total_price;

      if (discountVal > 0) {
        final_price = total_price - discountVal;
      }

      if (taxVal > 0) {
        final_price = final_price * taxVal;
      }

      return {
        ...baseItem,
        total_weight,
        total_price: final_price,
        total_price_b: total_price, // 👈 السعر قبل الخصم والضريبة
      };
    });

    const data = {
      client_id: parseInt(selectedClientId) || 0,
      permission_number: permissionNumber || null,
      date: date || null,
      payment_method: paymentMethod || null,
      payment_status:
        parseFloat(paid || 0) >= totalPriceAfterDiscount ? "done" : "credit",
      paid: parseFloat(paid) || 0,
      items: finalItems,
    };

    console.log("DATA TO SEND:", JSON.stringify(data, null, 2));

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      const contentType = response.headers.get("content-type");

      if (!contentType || !contentType.includes("application/json")) {
        const textResponse = await response.text();
        console.error(
          "Server returned non-JSON response:",
          textResponse.substring(0, 500)
        );

        if (textResponse.includes("<!DOCTYPE")) {
          throw new Error(
            "السيـرفر يعيد صفحة HTML بدلاً من JSON. قد يكون هناك خطأ في الـURL أو السيرفر."
          );
        } else if (textResponse.includes("404")) {
          throw new Error("404 - الصفحة غير موجودة. تحقق من الـURL.");
        } else if (textResponse.includes("500")) {
          throw new Error("500 - خطأ في السيرفر الداخلي.");
        } else if (
          textResponse.includes("Unauthorized") ||
          textResponse.includes("unauthorized")
        ) {
          throw new Error("غير مصرح بالوصول. قد يكون التوكن غير صالح.");
        } else {
          throw new Error(
            `استجابة غير متوقعة من السيرفر: ${textResponse.substring(0, 200)}`
          );
        }
      }

      const result = await response.json();
      console.log("Result:", result);

      if (response.ok) {
        setSuccess(true);
        setResponseData(result);
        setError(null);

        // تنظيف البيانات بعد النجاح
        localStorage.removeItem("saleItems");
        setItems([]);
        setPermissionNumber("");
        setDate("");
        setPaid("");
        setPaymentMethod("");
        setSelectedClientId("");
        setSelectedClient(null);
        setSize("");
        setPricetype("");
        setPrice("");
        setPriceBasedOnType("");
        setWeight("");
        setQuantity("");
        setManufacturingrate("");
        setDiscount("");
        setTax("");
        setPriceOfTax("");
        // setRemainingAmount("");
        // setItemPaymentMethod("");
        setType("");
        setSelectedItemId(null);
        setSelectedItemName("");

        setTimeout(() => setSuccess(false), 3000);
      } else {
        console.error("خطأ عند الحفظ:", result);
        let errorMessage =
          result.message || `خطأ ${response.status}: ${response.statusText}`;

        if (result.errors) {
          const errorsArray = Object.entries(result.errors)
            .map(([field, msgs]) => `${field}: ${msgs.join(", ")}`)
            .join("\n");
          errorMessage += `\nتفاصيل الأخطاء:\n${errorsArray}`;
        }

        setError(errorMessage);
        setResponseData(null);
      }
    } catch (err) {
      console.error("خطأ بالاتصال بالسيرفر:", err);
      setError("خطأ بالاتصال بالسيرفر: " + err.message);
      setResponseData(null);
    }
  };

  return (
    <div className="buy">
      {error && (
        <div
          className="error-message"
          style={{
            background: "#f8d7da",
            color: "#721c24",
            padding: "10px",
            margin: "10px 0",
            borderRadius: "5px",
            border: "1px solid #f5c6cb",
          }}
        >
          {error}
        </div>
      )}
      <form>
        {/* معلومات العملية */}
        <div className="one">
          <div className="part1">
            <h5 className="htitle">معلومات العملية</h5>
            <div className="lables">
              <div className="lable full">
                <label>رقم الاذن </label>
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
                <label>طريقة الدفع</label>
                <select
                  className="full"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="">اختر طريقة الدفع</option>
                  <option value="deposit">ايداع</option>
                  <option value="cash">نقدي</option>
                  <option value="cheque">شيك</option>
                  <option value="Visa">فيزا</option>
                  <option value="bank transfer">تحويل بنكي</option>
                </select>
              </div>
              <div className="lable full">
                <label htmlFor="">المدفوع</label>
                <input
                  type="number"
                  step="0.01"
                  value={paid}
                  onChange={(e) => setPaid(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
        <br></br>

        {/* تفاصيل العميل */}
        <div className="tow">
          <h5 className="htitle">تفاصيل العميل</h5>
          <div className="lable">
            <select value={selectedClientId} onChange={handleSelectClient}>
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
                  data={selectedClient.has_debt ? "عليه دين" : "مفيش دين"}
                />
              </div>
            </div>
          )}
        </div>

        <br></br>

        {/* معلومات الاصناف */}
        <div className="four">
          <h5 className="htitle">معلومات الاصناف</h5>
          <div>
            <div className="lables">
              <div className="lable full">
                <label htmlFor="">الصنف</label>
                <select
                  value={selectedItemId || ""}
                  onChange={(e) => {
                    const id = parseInt(e.target.value, 10);
                    setSelectedItemId(id);
                    const name = e.target.options[e.target.selectedIndex].text;
                    setSelectedItemName(name);
                  }}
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
                </select>
              </div>
              <div className="lable full">
                <label htmlFor="">النوع</label>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="" disabled>
                    اختر النوع
                  </option>
                  <option value="package">لفة</option>
                  <option value="cutting">مقصوص</option>
                </select>
              </div>
              <div className="lable full">
                <label htmlFor="">المقاس</label>
                <input
                  type="number"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                />
              </div>
            </div>
            <br></br>

            <div className="lables">
              <div className="lable">
                <label htmlFor="">نوع السعر</label>
                <select
                  value={pricetype}
                  onChange={(e) => setPricetype(e.target.value)}
                >
                  <option value="" disabled>
                    اختر نوع السعر
                  </option>
                  <option value="رابطة او رول">رابطة او رول</option>
                  <option value="السعر بالطن">السعر بالطن</option>
                  <option value="gram">جرام</option>
                </select>
              </div>
              <div className="lable">
                <label htmlFor="">السعر</label>
                <input
                  type="number"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
              <div className="lable">
                <label htmlFor="">السعر حسب النوع</label>
                <input
                  type="number"
                  step="0.01"
                  value={priceBasedOnType}
                  onChange={(e) => setPriceBasedOnType(e.target.value)}
                />
              </div>
              <div className="lable">
                <label htmlFor="">الوزن</label>
                <input
                  type="number"
                  step="0.01"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>
            </div>
            <br></br>

            <div className="lables">
              <div className="lable">
                <label htmlFor="">العدد</label>
                <input
                  type="number"
                  step="0.01"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>
              <div className="lable">
                <label htmlFor="">نسبة المصنعية</label>
                <input
                  type="number"
                  step="0.01"
                  value={manufacturingrate}
                  onChange={(e) => setManufacturingrate(e.target.value)}
                />
              </div>
              <div className="lable">
                <label htmlFor="">الخصم</label>
                <input
                  type="number"
                  step="0.01"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                />
              </div>
              <div className="lable">
                <label htmlFor="">الضريبة %</label>
                <input
                  type="number"
                  step="0.01"
                  value={tax}
                  onChange={(e) => setTax(e.target.value)}
                />
              </div>
            </div>
            <br></br>

            <div className="lables">
              <div className="lable">
                <label htmlFor="">قيمة الضريبة</label>
                <input
                  type="number"
                  step="0.01"
                  value={priceOfTax}
                  onChange={(e) => setPriceOfTax(e.target.value)}
                />
              </div>
              {/* <div className="lable">
                  <label htmlFor="">المبلغ المتبقي</label>
                  <input
                    type="number"
                    step="0.01"
                    value={remainingAmount}
                    onChange={(e) => setRemainingAmount(e.target.value)}
                  />
                </div> */}
              {/* <div className="lable">
                  <label htmlFor="">طريقة دفع العنصر</label>
                  <select
                    value={itemPaymentMethod}
                    onChange={(e) => setItemPaymentMethod(e.target.value)}
                  >
                    <option value="" disabled>اختر طريقة الدفع</option>
                    <option value="cash">نقدي</option>
                    <option value="credit">آجل</option>
                  </select>
                </div> */}
              <br></br>
            </div>

            <div className="tablesales full">
              <div className="buttonsfour">
                <button
                  type="button"
                  className="buttonglobal bluebutton"
                  onClick={handleAddItem}
                >
                  اضافة
                </button>
              </div>
              <br></br>

              <TableView
                tableId="table-to-print"
                columns={columns}
                data={tableData.slice((page - 1) * limit, page * limit)}
                page={page}
                total={items.length}
                limit={limit}
                onPageChange={(p) => setPage(p)}
                actions={actions}
              />
            </div>
          </div>
        </div>
        <div className="save">
          <button
            type="button"
            className="buttonglobal bluebutton "
            onClick={sendData}
          >
            حفظ الفاتورة
          </button>
        </div>
      </form>

      {success && <Success />}

      {/* تعديل العنصر */}
      <MainModal
        isOpen={openEdit}
        onClose={() => {
          setOpenEdit(false);
          setEditingItem(null);
          setEditingIndex(null);
        }}
        title="تعديل العنصر"
        icon={<Add />}
      >
        {editingItem ? (
          <div className="edit-form">
            <div className="lable">
              <label>الصنف (الاسم)</label>
              <input
                type="text"
                value={editingItem.name || ""}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, name: e.target.value })
                }
              />
            </div>

            <div className="lable">
              <label>النوع</label>
              <select
                value={editingItem.type || ""}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, type: e.target.value })
                }
              >
                <option value="">اختر النوع</option>
                <option value="package">لفة</option>
                <option value="cutting">مقصوص</option>
              </select>
            </div>

            <div className="lable">
              <label>المقاس</label>
              <input
                type="text"
                value={editingItem.size || ""}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, size: e.target.value })
                }
              />
            </div>

            <div className="lable">
              <label>نوع السعر</label>
              <input
                type="text"
                value={editingItem.price_type || ""}
                onChange={(e) =>
                  setEditingItem({
                    ...editingItem,
                    price_type: e.target.value,
                  })
                }
              />
            </div>

            <div className="lable">
              <label>السعر</label>
              <input
                type="number"
                step="0.01"
                value={editingItem.price || ""}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, price: e.target.value })
                }
              />
            </div>

            <div className="lable">
              <label>السعر حسب النوع</label>
              <input
                type="number"
                step="0.01"
                value={editingItem.price_based_on_type || ""}
                onChange={(e) =>
                  setEditingItem({
                    ...editingItem,
                    price_based_on_type: e.target.value,
                  })
                }
              />
            </div>

            <div className="lable">
              <label>الوزن</label>
              <input
                type="number"
                step="0.01"
                value={editingItem.weight || ""}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, weight: e.target.value })
                }
              />
            </div>

            <div className="lable">
              <label>العدد</label>
              <input
                type="number"
                step="0.01"
                value={editingItem.quantity || ""}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, quantity: e.target.value })
                }
              />
            </div>

            <div className="lable">
              <label>نسبة المصنعية</label>
              <input
                type="number"
                step="0.01"
                value={editingItem.manufacturing_rate || ""}
                onChange={(e) =>
                  setEditingItem({
                    ...editingItem,
                    manufacturing_rate: e.target.value,
                  })
                }
              />
            </div>

            <div className="lable">
              <label>الخصم</label>
              <input
                type="number"
                step="0.01"
                value={editingItem.discount || ""}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, discount: e.target.value })
                }
              />
            </div>

            <div className="lable">
              <label>الضريبة %</label>
              <input
                type="number"
                step="0.01"
                value={editingItem.tax || ""}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, tax: e.target.value })
                }
              />
            </div>

            <div className="lable">
              <label>قيمة الضريبة</label>
              <input
                type="number"
                step="0.01"
                value={editingItem.price_of_tax || ""}
                onChange={(e) =>
                  setEditingItem({
                    ...editingItem,
                    price_of_tax: e.target.value,
                  })
                }
              />
            </div>

            {/* <div className="lable">
              <label>المبلغ المتبقي</label>
              <input
                type="number"
                step="0.01"
                value={editingItem.remaining_amount || ""}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, remaining_amount: e.target.value })
                }
              />
            </div> */}

            {/* <div className="lable">
              <label>طريقة دفع العنصر</label>
              <select
                value={editingItem.payment_method || ""}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, payment_method: e.target.value })
                }
              >
                <option value="">اختر طريقة الدفع</option>
                <option value="cash">نقدي</option>
                <option value="credit">آجل</option>
              </select>
            </div> */}

            <div className="buttons flexrow" style={{ marginTop: 12 }}>
              <button
                type="button"
                className="buttonglobal bluebutton"
                onClick={handleSaveEdit}
              >
                حفظ التعديل
              </button>
              <button
                type="button"
                className="buttonglobal"
                onClick={() => {
                  setOpenEdit(false);
                  setEditingItem(null);
                  setEditingIndex(null);
                }}
              >
                إلغاء
              </button>
            </div>
          </div>
        ) : (
          <div style={{ padding: 16 }}>لا يوجد عنصر للتعديل.</div>
        )}
      </MainModal>
    </div>
  );
};

export default Sell;

// <div className="one">
//   <div className="part1">
//     <h5 className="htitle">معلومات العملية</h5>
//     <div className="lables">
//       <div className="lable">
//         <label htmlFor="">النوع</label>
//         <input type="text" />
//       </div>
//       <div className="lable">
//         <label htmlFor="">النوع</label>
//         <input type="text" />
//       </div>
//       <div className="lable">
//         <label htmlFor="">النوع</label>
//         <input type="text" />
//       </div>
//     </div>
//   </div>

// </div>

// <div className="tow">
//   <div className="part1">
//     <h5 className="htitle">تفاصيل العميل</h5>
//     <div className="lable">
//       <label htmlFor="">العميل او المورد</label>
//       <input type="text" />
//     </div>
//     <div className="user">
//       <ClientsIcon />
//       <LableData head="الاسم" data="خالد محمد" />
//     </div>
//     <div className="user">
//       <ClientsIcon />
//       <LableData head="اجمالي الفواتير" data="25456" />
//     </div>
//     <div className="user">
//       <ClientsIcon />
//       <LableData head="التصنيف" data="مورد" />
//     </div>
//     <div className="users">
//       <div className="user">
//         <ClientsIcon />
//         <LableData head="عدد العمليات" data="124587" />
//       </div>
//       <div className="user">
//         <ClientsIcon />
//         <LableData head="مدين / دائن" data="511215" />
//       </div>
//     </div>
//   </div>

//   <div className="part2">
//     <div className="htitle2">
//       <h5>الأصناف</h5>
//       <div>
//         <input type="checkbox" name="" id="" />
//         <label>الكل </label>
//       </div>
//     </div>
//     <div className="nameproduct">
//       <div className="duteal">
//         <input type="checkbox" name="" id="" />
//         <label>الصنف </label>
//       </div>

//       <div className="diteals">
//         <LableData head="الوزن" data="25456" />
//         <LableData head="الكمية المطلوبة" data="25456" />
//         <LableData head="العدد المتوفر" data="25456" />
//       </div>
//     </div>

//     <button className="buttonglobal bluebutton">اضافة</button>
//   </div>
// </div>

// <div className="three">
//   <div className="part1">
//     <h5 className="htitle">معلومات الدفع</h5>
//     <div className="lables">
//       <div className="lable">
//         <label htmlFor="">ضريبة الدفع</label>
//         <input type="text" />
//       </div>
//       <div className="lable">
//         <label htmlFor="">المدفوع</label>
//         <input type="text" />
//       </div>
//       <div className="lable">
//         <label htmlFor="">ضريبة ارباح تجارية</label>
//         <input type="text" />
//       </div>
//     </div>
//   </div>
//   <div className="part2">
//     <div className="deitales">
//       <div className="oned">
//         <div>
//           <p>المتبقي</p>
//           <p>2000</p>
//         </div>
//         <div>
//           <p>السعر الاجمالي</p>
//           <p>3000</p>
//         </div>
//       </div>
//       <div className="oned">
//         <div>
//           <p>المتبقي</p>
//           <p>2000</p>
//         </div>
//         <div>
//           <p>السعر الاجمالي</p>
//           <p>3000</p>
//         </div>
//       </div>{" "}
//     </div>
//   </div>
// </div>

// <div className="four">
//   <div className="part1">
//     <h5 className="htitle">معلومات الاصناف</h5>
//     <div>
//       <div className="lables">
//         <div className="lable">
//           <label htmlFor="">الصنف</label>
//           <input type="text" />
//         </div>
//         <div className="lable">
//           <label htmlFor="">المقاس</label>
//           <input type="text" />
//         </div>
//         <div className="lable">
//           <label htmlFor="">نوع الصنف</label>
//           <input type="text" />
//         </div>
//         <div className="lable">
//           <label htmlFor="">السعر</label>
//           <input type="text" />
//         </div>
//       </div>
//       <div className="lables">
//         <div className="lable">
//           <label htmlFor="">العدد</label>
//           <input type="text" />
//         </div>
//         <div className="lable">
//           <label htmlFor="">نسبة المصنعية</label>
//           <input type="text" />
//         </div>
//         <div className="lable">
//           <label htmlFor="">السعر</label>
//           <input type="text" />
//         </div>
//         <div className="lable">
//           <label htmlFor="">البيان</label>
//           <input type="text" />
//         </div>
//       </div>
//       <div className="lables">
//         <div className="lable">
//           <label htmlFor="">الخصم</label>
//           <input type="text" />
//         </div>
//         <div className="lable">
//           <label htmlFor="">قيمة الخصم</label>
//           <input type="text" />
//         </div>
//       </div>
//     </div>
//     <div className="buttons">
//       <button className="buttonglobal bluebutton">اضافة </button>
//       <button className="buttonglobal orangebutton">
//         حساب مبلغ الاستيراد
//       </button>
//       <button className="buttonglobal fayroz">حساب وزن البكرة</button>
//     </div>
//     <div className="table">
//       123456789
//     </div>
//   </div>
// </div>
// <div className="five">
//    <div className="numbers">
//     <Number head="اجمالي الاسعار" data="2000" />
//     <Number head="عدد الاصناف" data="2000" />
//     <Number head="ضريبة القيمة المضافة" data="2000" />
//     <Number head="الخصم" data="2000" />
//               <Number head="السعر النهائي" data="2000" />

//   </div>
// </div>
