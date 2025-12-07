// import "./Buy.css";
// import { ClientsIcon } from "../icons/icons";
// import LableData from "../Subcomponents/LableData";
// import Number from "../Subcomponents/Number";
// import { useState, useEffect } from "react";
// import Success from "../Subcomponents/Success";
// import { DeleteIcon, EdittIcon, Add } from "../icons/icons";
// import TableView from "../Subcomponents/TableView";
// import MainModal from "../MainModelP";

// const Buy = () => {
//   const [responseData, setResponseData] = useState(null);
//   const [error, setError] = useState(null);
//   const token = localStorage.getItem("token");
//   const [success, setSuccess] = useState(false);
//   const [openEdit, setOpenEdit] = useState(false);
//   const [permissionNumber, setPermissionNumber] = useState("");
//   const [date, setDate] = useState("");
//   const [paid, setPaid] = useState("");
//   const [paymentMethod, setPaymentMethod] = useState("");
//   const [size, setSize] = useState("");
//   const [pricetype, setPricetype] = useState("");
//   const [price, setPrice] = useState("");
//   const [weight, setWeight] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [manufacturingrate, setManufacturingrate] = useState("");
//   const [noteg, setNoteg] = useState("");
//   const [discount, setDiscount] = useState("");
//   const [tax, setTax] = useState("");
//   const [type, setType] = useState("");
//   /* حساب مبلغ الاستيراد*/
//   const [openIamount, setOpenIamount] = useState(false);
//   const [dollarAmount, setDollarAmount] = useState("");
//   const [exchangeRate, setExchangeRate] = useState("");
//   const [customs, setCustoms] = useState("");
//   const [bankFees, setBankFees] = useState("");
//   /* حساب وزن البكرة*/
//   const [openW, setOpenW] = useState(false);
//   const [length, setLength] = useState("");
//   const [width, setWidth] = useState("");
//   const [gram, setGram] = useState("");
//   const [meterPrice, setMeterPrice] = useState("");
//   const [rollCount, setRollCount] = useState("");
//   const [tonPrice, setTonPrice] = useState("");
//   const [note, setNote] = useState("");

//   const sendData = async () => {
//   const url = "https://backendtwo.mansourpack.com/api/purshase/store";

//   if (!token) {
//     console.error("TOKEN غير موجود!");
//     setError("TOKEN غير موجود، الرجاء تسجيل الدخول.");
//     return;
//   }

//   // تأكد من أن tableData تم تحضيرها بشكل صحيح
//   if (!tableData || tableData.length === 0) {
//     setError("لا توجد عناصر لإرسالها");
//     return;
//   }

//   // تحضير العناصر بالشكل الصحيح
//   const finalItems = tableData.map((item) => {
//     // تحويل البيانات إلى الأرقام المناسبة
//     const baseItem = {
//       item_id: parseInt(item.item_id) || 0,
//       type: item.type || null,
//       price_type: item.price_type || null,
//       price: parseFloat(item.price) || 0,
//       weight: parseFloat(item.weight) || 0,
//       quantity: parseFloat(item.quantity) || 0,
//       manufacturing_rate: parseFloat(item.manufacturing_rate) || 0,
//       tax: parseFloat(item.tax) || 0,
//       discount: parseFloat(item.discount) || 0,
//       size: parseFloat(item.size) || null,
//       note_g: item.noteg || null, // توحيد الاسم
//     };

//     // حساب الوزن الإجمالي والسعر (إذا كان الباكيند يتوقعها)
//     const total_weight = (parseFloat(item.quantity) || 0) * (parseFloat(item.weight) || 0);
//     let total_price_b = 0;

//     if (item.price_type === "السعر بالطن") {
//       total_price_b = total_weight * (parseFloat(item.price) || 0);
//     } else {
//       total_price_b = (parseFloat(item.quantity) || 0) * (parseFloat(item.price) || 0);
//     }

//     const discountVal = parseFloat(item.discount) || 0;
//     const taxVal = parseFloat(item.tax) || 0;
//     let total_price = total_price_b;

//     if (discountVal + taxVal !== 0) {
//       total_price = total_price_b * (1 - discountVal / 100) * (1 + taxVal / 100);
//     }

//     return {
//       ...baseItem,
//       total_weight,
//       total_price_b,
//       total_price,
//       // الحقول التالية قد تكون عامة للفاتورة كلها، وليست لكل عنصر
//       length: length || null,
//       width: width || null,
//       gram: gram || null,
//       meter_price: meterPrice || null,
//       roll_count: rollCount || null,
//       ton_price: tonPrice || null,
//       note: note || null,
//       dollar_amount: dollarAmount || null,
//       exchange_rate: exchangeRate || null,
//       customs: customs || null,
//       bank_fees: bankFees || null,
//     };
//   });

//   // حساب إجمالي السعر بعد الخصم
//   const totalPriceAfterDiscount = finalItems.reduce(
//     (sum, item) => sum + (item.total_price || 0),
//     0
//   );

//   // تحديد حالة الدفع
//   const payment_status =
//     parseFloat(paid || 0) === totalPriceAfterDiscount ? "done" : "partial";

//   const data = {
//     client_id: parseInt(selectedClientId) || 0,
//     permission_number: permissionNumber || null,
//     date: date || null,
//     payment_method: paymentMethod || null,
//     payment_status: payment_status,
//     paid: parseFloat(paid) || 0,
//     items: finalItems,
//   };

//   console.log("DATA TO SEND:", JSON.stringify(data, null, 2)); // طباعة البيانات بشكل منظم

//   try {
//     const response = await fetch(url, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${token}`,
//       },
//       body: JSON.stringify(data),
//     });

//     const result = await response.json();

//     if (response.ok) {
//       setSuccess(true);
//       setResponseData(result);
//       setError(null);

//       // تنظيف البيانات
//       localStorage.removeItem("purchaseItems");
//       setItems([]);

//       setTimeout(() => setSuccess(false), 3000);
//     } else {
//       console.error("خطأ عند الحفظ:", result);
//       let errorMessage = result.message || "حدث خطأ أثناء الإرسال";

//       if (result.errors) {
//         const errorsArray = Object.entries(result.errors)
//           .map(([field, msgs]) => `${field}: ${msgs.join(", ")}`)
//           .join("\n");
//         errorMessage += `\nتفاصيل الأخطاء:\n${errorsArray}`;
//       }

//       setError(errorMessage);
//       setResponseData(null);
//     }
//   } catch (err) {
//     console.error("خطأ بالاتصال بالسيرفر:", err);
//     setError("خطأ بالاتصال بالسيرفر: " + err.message);
//     setResponseData(null);
//   }
// };
//   /*جلب بيانات العميل */
//   const [clients, setClients] = useState([]);
//   const [selectedClientId, setSelectedClientId] = useState("");
//   const [selectedClient, setSelectedClient] = useState(null);

//   // جلب بيانات العملاء من API
//   useEffect(() => {
//     const fetchClients = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         const res = await fetch(
//           "https://backendtwo.mansourpack.com/api/client/index",
//           {
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         const data = await res.json();
//         // console.log("CLIENTS =", data.data);
//         setClients(data.data);
//       } catch (err) {
//         console.log(err);
//       }
//     };

//     fetchClients();
//   }, []);

//   // تغيير العميل المختار
//   const handleSelectClient = (e) => {
//     const id = e.target.value; // هنا STRING
//     setSelectedClientId(id);

//     const client = clients.find((c) => c.id == id); // لاحظ == مش ===
//     // console.log("FOUND CLIENT =", client);

//     setSelectedClient(client);
//   };

//   /*جلب الاصناف */
//   const [recommendations, setRecommendations] = useState({
//     recommended: [],
//     others: [],
//   });
//   // const [selectedRecommendation, setSelectedRecommendation] = useState("");
//   const [selectedItemId, setSelectedItemId] = useState(null); // موجود عندك
//   const [selectedItemName, setSelectedItemName] = useState(""); // ⭐ جديد

//   useEffect(() => {
//     if (!selectedClientId) return; // لو مفيش عميل مختار

//     const fetchRecommendations = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const res = await fetch(
//           `https://backendtwo.mansourpack.com/api/client/recommendation/${selectedClientId}`,
//           {
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: token ? `Bearer ${token}` : "",
//             },
//           }
//         );

//         const data = await res.json();
//         // console.log("RECOMMENDATIONS =", data);
//         setRecommendations({
//           recommended: data.recommended || [],
//           others: data.others || [],
//         });
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchRecommendations();
//   }, [selectedClientId]);

//   /*الاضافة في اللوكال استورتج*/
//   const handleAddItem = () => {
//     // أولاً: حاول نجيب الاسم من selectedItemName اللي خزناه عند اختيار المستخدم
//     let itemName = selectedItemName || "";

//     // لو لسه فاضي نحاول نبحث في recommendations (حالة نادرة لو استخدمت keyboard selection أو غيرها)
//     if (!itemName) {
//       const selectedObject =
//         recommendations.recommended.find(
//           (i) => String(i.id) === String(selectedItemId)
//         ) ||
//         recommendations.others.find(
//           (i) => String(i.id) === String(selectedItemId)
//         );
//       if (selectedObject) itemName = selectedObject.name;
//     }

//     // لو لسه فاضي ممكن نضع اسم افتراضي
//     if (!itemName) itemName = "صنف غير معروف";

//     const newItem = {
//       name: itemName,
//       item_id: selectedItemId, // ✅ الرقم الصح
//       size,
//       price_type: pricetype,
//       price,
//       weight,
//       quantity,
//       manufacturing_rate: manufacturingrate,
//       noteg,
//       discount,
//       tax,
//       type,
//     };

//     const storedItems = JSON.parse(localStorage.getItem("purchaseItems")) || [];
//     storedItems.push(newItem);
//     localStorage.setItem("purchaseItems", JSON.stringify(storedItems));

//     // افراغ الحقول
//     setSelectedItemId(null);
//     setSelectedItemName(""); // ⭐ نفرغ الاسم كمان
//     setSize("");
//     setPricetype("");
//     setPrice("");
//     setWeight("");
//     setQuantity("");
//     setManufacturingrate("");
//     setNoteg("");
//     setDiscount("");
//     setTax("");
//     setType("");
//     setItems(storedItems);
//     console.log("selectedItemId:", selectedItemId); // يجب أن يظهر 29
//     console.log("selectedItemName:", selectedItemName); // يظهر "البودي"
//   };

//   /*عرض الداتا*/
//   const [items, setItems] = useState([]);
//   useEffect(() => {
//     const storedItems = JSON.parse(localStorage.getItem("purchaseItems")) || [];
//     setItems(storedItems);
//   }, []); // هتنفذ مرة واحدة عند تحميل الصفحة

//   const [page, setPage] = useState(1);
//   const limit = 10;
//   // قبل ما تبعت data للـ TableView نضيف _realIndex لكل عنصر
//   const tableData = items.map((item, idx) => {
//     const price = parseFloat(item.price) || 0;
//     const weight = parseFloat(item.weight) || 0;
//     const quantity = parseFloat(item.quantity) || 0;
//     const discount = parseFloat(item.discount) || 0; // افتراضي 0
//     const tax = parseFloat(item.tax) || 0; // افتراضي 0

//     // الوزن الإجمالي
//     const total_weight = quantity * weight;

//     // السعر الإجمالي قبل الخصم
//     let total_price_b = 0;
//     if (item.price_type === "السعر بالطن") {
//       total_price_b = total_weight * price;
//     } else {
//       total_price_b = quantity * price;
//     }

//     // السعر الإجمالي بعد الخصم
//     let total_price = total_price_b;
//     if (discount + tax !== 0) {
//       total_price = total_price_b * (1 - discount / 100) * (1 + tax / 100);
//     }

//     return {
//       ...item,
//       _realIndex: idx,
//       total_weight: total_weight.toFixed(2),
//       total_price_b: total_price_b.toFixed(2),
//       total_price: total_price.toFixed(2),
//     };
//   });
//   // حساب إجمالي السعر بعد الخصم لكل العناصر
//   const totalPriceAfterDiscount = tableData.reduce(
//     (sum, item) => sum + parseFloat(item.total_price || 0),
//     0
//   );

//   // تحديد حالة الدفع
//   const payment_status =
//     parseFloat(paid || 0) === totalPriceAfterDiscount ? "done" : "partial";

//   const columns = [
//     { label: "#", key: "index" },
//     { label: "الصنف", key: "name" }, // ⭐ FIX: العرض سيكون من name
//     { label: "المقاس", key: "size" },
//     { label: "نوع السعر", key: "price_type" },
//     { label: "السعر", key: "price" },
//     { label: "الوزن", key: "weight" },
//     { label: "العدد", key: "quantity" },
//     { label: "المصنعية", key: "manufacturing_rate" },
//     { label: "البيان", key: "noteg" },
//     { label: "الخصم", key: "discount" },
//     { label: "الضريبة", key: "tax" },
//     { label: "النوع", key: "type" },
//     { label: "اجمالي السعر قبل الخصم", key: "total_price_b" },
//     { label: "اجمالي السعر بعد الخصم ", key: "total_price" },
//     { label: "اجمالي الوزن", key: "total_weight" },
//   ];
//   const actions = [
//     (row) => (
//       <span
//         onClick={() => {
//           handleEditItem(row._realIndex); // استخدم _realIndex
//         }}
//         title="تعديل"
//       >
//         <EdittIcon style={{ cursor: "pointer" }} />
//       </span>
//     ),

//     (row) => (
//       <span
//         onClick={() => {
//           handleDeleteItem(row._realIndex); // استخدم _realIndex
//         }}
//         title="حذف"
//       >
//         <DeleteIcon style={{ cursor: "pointer" }} />
//       </span>
//     ),
//   ];

//   /*حذف*/
//   const handleDeleteItem = (index) => {
//     const updatedItems = items.filter((_, i) => i !== index);
//     setItems(updatedItems);
//     localStorage.setItem("purchaseItems", JSON.stringify(updatedItems));
//   };
//   /*تعديل*/
//   const [editingItem, setEditingItem] = useState(null);
//   const [editingIndex, setEditingIndex] = useState(null);

//   const handleEditItem = (index) => {
//     setEditingItem(items[index] ? { ...items[index] } : null);
//     setEditingIndex(index);
//     setOpenEdit(true); // افتح الـ modal للتعديل
//   };

//   const handleSaveEdit = () => {
//     if (editingIndex === null || editingItem === null) {
//       setOpenEdit(false);
//       return;
//     }
//     const updatedItems = [...items];
//     updatedItems[editingIndex] = editingItem;
//     setItems(updatedItems);
//     localStorage.setItem("purchaseItems", JSON.stringify(updatedItems));
//     setEditingItem(null);
//     setEditingIndex(null);
//     setOpenEdit(false);
//   };

//   {
//     /* حساب مبلغ الاستيراد*/
//   }
//   const handleAddImportData = () => {
//     setSuccess(true);
//     // هنا تحفظ القيم في state العامة عشان تروح للفورم الكبير
//     // setOpenIamount(false); // تقفل المودال بعد الإضافة
//     setTimeout(() => setSuccess(false), 3000);
//   };

//   /* حساب وزن البكرة*/
//   const handleAddDetails = () => {
//     setSuccess(true);
//     // هنا تحفظ القيم في state العامة عشان تروح للفورم الكبير
//     // setOpenIamount(false); // تقفل المودال بعد الإضافة
//     setTimeout(() => setSuccess(false), 3000);
//     // ممكن تقفل مودال لو فيه
//     // setOpenX(false);
//   };

//   return (
//     <div className="buy">
//       <form>
//         {/* //معبومات العمليه */}
//         <div className="one">
//           <div className="part1">
//             <h5 className="htitle">معلومات العملية</h5>
//             <div className="lables">
//               <div className="lable">
//                 <label>رقم الاذن </label>
//                 <input
//                   type="text"
//                   value={permissionNumber}
//                   onChange={(e) => setPermissionNumber(e.target.value)}
//                 />
//               </div>
//               <div className="lable">
//                 <label>التاريخ</label>
//                 <input
//                   type="date"
//                   value={date}
//                   onChange={(e) => setDate(e.target.value)}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//         <br></br>
//         {/* //تفاصيل العميل */}
//         <div className="tow">
//           <div className="part1">
//             <h5 className="htitle">تفاصيل العميل</h5>
//             <div className="lable">
//               <select value={selectedClientId} onChange={handleSelectClient}>
//                 <option value="" disabled>
//                   اختر العميل
//                 </option>

//                 {clients.map((client) => (
//                   <option key={client.id} value={client.id}>
//                     {client.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//             {selectedClient && (
//               <>
//                 <div className="user">
//                   <ClientsIcon />
//                   <LableData head="الاسم" data={selectedClient.name} />
//                 </div>
//                 <div className="flexrow">
//                   <div className="user">
//                     <ClientsIcon />
//                     <LableData
//                       head="اجمالي المبيعات"
//                       data={selectedClient.sales_count}
//                     />
//                   </div>

//                   <div className="user">
//                     <ClientsIcon />
//                     <LableData
//                       head="اجمالي مبلغ المبيعات"
//                       data={selectedClient.sales_total}
//                     />
//                   </div>
//                 </div>

//                 <div className="flexrow">
//                   <div className="user">
//                     <ClientsIcon />
//                     <LableData
//                       head="اجمالي المشتريات"
//                       data={selectedClient.purchase_count}
//                     />
//                   </div>

//                   <div className="user">
//                     <ClientsIcon />
//                     <LableData
//                       head="اجمالي مبلغ المشتريات"
//                       data={selectedClient.purchase_total}
//                     />
//                   </div>
//                 </div>
//                 <div className="flexrow">
//                   <div className="user">
//                     <ClientsIcon />
//                     <LableData
//                       head="المتبقي"
//                       data={selectedClient.total_remaining_debt}
//                     />
//                   </div>

//                   <div className="user">
//                     <ClientsIcon />
//                     <LableData
//                       head="مدين / دائن"
//                       data={selectedClient.has_debt ? "عليه دين" : "مفيش دين"}
//                     />
//                   </div>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//         <br></br>
//         {/*معلومات  الدفع */}

//         <div className="three">
//           <div className="part1">
//             <h5 className="htitle">معلومات الدفع</h5>
//             <div className="lables">
//               <div className="lable full">
//                 <label>طريقة الدفع</label>
//                 <select
//                   className="full"
//                   value={paymentMethod}
//                   onChange={(e) => setPaymentMethod(e.target.value)}
//                 >
//                   <option value="">اختر طريقة الدفع</option>
//                   <option value="deposit">ايداع</option>
//                   <option value="cash">نقدي</option>
//                   <option value="cheque">شيك</option>
//                 </select>{" "}
//               </div>
//               <div className="lable full">
//                 <label htmlFor="">المدفوع</label>
//                 <input
//                   type="text"
//                   value={paid}
//                   onChange={(e) => setPaid(e.target.value)}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//         {/* معلومات الاصناف */}
//         <div className="four">
//           <div className="part1">
//             <h5 className="htitle">معلومات الاصناف</h5>
//             <div>
//               <div className="lables">
//                 <div className="lable full">
//                   <label htmlFor="">الصنف</label>
//                   <select
//                     value={selectedItemId || ""}
//                     onChange={(e) => {
//                       // لازم القيمة تكون نص رقم بس
//                       const id = parseInt(e.target.value, 10);

//                       console.log("VALUE FROM SELECT =", e.target.value);
//                       console.log("TYPE =", typeof e.target.value);

//                       setSelectedItemId(id);

//                       // جلب اسم الصنف المعروض
//                       const name =
//                         e.target.options[e.target.selectedIndex].text;
//                       setSelectedItemName(name);
//                     }}
//                   >
//                     <option value="" disabled>
//                       اختر الصنف
//                     </option>

//                     {recommendations.recommended.length > 0 && (
//                       <optgroup label="الموصى بها">
//                         {recommendations.recommended.map((item) => (
//                           <option key={item.id} value={item.id}>
//                             {item.name}
//                           </option>
//                         ))}
//                       </optgroup>
//                     )}

//                     {recommendations.others.length > 0 && (
//                       <optgroup label="أخرى">
//                         {recommendations.others.map((item) => (
//                           <option key={item.id} value={item.id}>
//                             {item.name}
//                           </option>
//                         ))}
//                       </optgroup>
//                     )}
//                   </select>
//                 </div>
//                 <div className="lable full">
//                   <label htmlFor="">المقاس</label>
//                   <input
//                     type="text"
//                     value={size}
//                     onChange={(e) => setSize(e.target.value)}
//                   />{" "}
//                 </div>
//                 <div className="lable full">
//                   <div className="lable">
//                     <label htmlFor="">نوع السعر</label>
//                     <select
//                       value={pricetype}
//                       onChange={(e) => setPricetype(e.target.value)}
//                     >
//                       <option value="" disabled>
//                         اختر نوع السعر
//                       </option>
//                       <option value="رابطة او رول">رابطة او رول</option>
//                       <option value="السعر بالطن">السعر بالطن</option>
//                     </select>
//                   </div>
//                 </div>
//                 <div className="lable full">
//                   <label htmlFor="">السعر</label>
//                   <input
//                     type="text"
//                     value={price}
//                     onChange={(e) => setPrice(e.target.value)}
//                   />
//                 </div>
//               </div>
//               <br></br>
//               <div className="lables">
//                 <div className="lable">
//                   <label htmlFor="">الوزن</label>
//                   <input
//                     type="text"
//                     value={weight}
//                     onChange={(e) => setWeight(e.target.value)}
//                   />
//                 </div>
//                 <div className="lable">
//                   <label htmlFor="">العدد</label>
//                   <input
//                     type="text"
//                     value={quantity}
//                     onChange={(e) => setQuantity(e.target.value)}
//                   />
//                 </div>
//                 <div className="lable">
//                   <label htmlFor="">نسبة المصنعية</label>
//                   <input
//                     type="text"
//                     value={manufacturingrate}
//                     onChange={(e) => setManufacturingrate(e.target.value)}
//                   />
//                 </div>
//                 <div className="lable">
//                   <label htmlFor="">البيان</label>
//                   <input
//                     type="text"
//                     value={noteg}
//                     onChange={(e) => setNoteg(e.target.value)}
//                   />
//                 </div>
//               </div>
//               <br></br>

//               <div className="lables">
//                 <div className="lable full">
//                   <label htmlFor="">قيمة الخصم</label>
//                   <input
//                     type="text"
//                     value={discount}
//                     onChange={(e) => setDiscount(e.target.value)}
//                   />
//                 </div>
//                 <div className="lable full">
//                   <label htmlFor="">ضريبة ارباح تجارية</label>
//                   <input
//                     type="text"
//                     value={tax}
//                     onChange={(e) => setTax(e.target.value)}
//                   />
//                 </div>
//                 <div className="lable full">
//                   <label htmlFor="">النوع</label>
//                   <select
//                     value={type}
//                     onChange={(e) => setType(e.target.value)}
//                   >
//                     <option value="" disabled>
//                       اختر النوع
//                     </option>
//                     <option value="package">لفة</option>
//                     <option value="cutting">مقصوص</option>
//                   </select>
//                 </div>
//               </div>
//               <br></br>
//             </div>
//             <div className="tablesales full">
//               <button
//                 type="button"
//                 className="buttonglobal bluebutton"
//                 onClick={handleAddItem}
//               >
//                 اضافة
//               </button>
//               <br></br>

//               <TableView
//                 tableId="table-to-print"
//                 columns={columns}
//                 data={tableData.slice((page - 1) * limit, page * limit)} // <-- هنا
//                 page={page}
//                 total={items.length}
//                 limit={limit}
//                 onPageChange={(p) => setPage(p)}
//                 actions={actions}
//               />
//             </div>
//           </div>
//         </div>
//         <div className="buttonsfour">
//           <button
//             type="button"
//             className="buttonglobal orangebutton"
//             onClick={() => setOpenIamount(true)}
//           >
//             حساب مبلغ الاستيراد
//           </button>

//           <button
//             type="button"
//             className="buttonglobal fayroz"
//             onClick={() => setOpenW(true)}
//           >
//             حساب وزن البكرة
//           </button>
//           <button type="button" className="buttonglobal red">
//             حساب الوزن بالكيلو
//           </button>
//         </div>
//         <button
//           type="button"
//           className="buttonglobal bluebutton full"
//           onClick={sendData}
//         >
//           حفظ المطلوب
//         </button>
//       </form>
//       {success && <Success />}
//       {/* تعديل العنصر */}
//       <MainModal
//         isOpen={openEdit}
//         onClose={() => {
//           setOpenEdit(false);
//           setEditingItem(null);
//           setEditingIndex(null);
//         }}
//         title="تعديل العنصر"
//         icon={<Add />}
//       >
//         {/* Popup content: لو فيه editingItem نظهر الفورم */}
//         {editingItem ? (
//           <div className="edit-form">
//             <div className="lable">
//               <label>الصنف (الاسم)</label>
//               <input
//                 type="text"
//                 value={editingItem.name || ""}
//                 onChange={(e) =>
//                   setEditingItem({ ...editingItem, name: e.target.value })
//                 }
//               />
//             </div>

//             <div className="lable">
//               <label>المقاس</label>
//               <input
//                 type="text"
//                 value={editingItem.size || ""}
//                 onChange={(e) =>
//                   setEditingItem({ ...editingItem, size: e.target.value })
//                 }
//               />
//             </div>

//             <div className="lable">
//               <label>نوع السعر</label>
//               <input
//                 type="text"
//                 value={editingItem.price_type || ""}
//                 onChange={(e) =>
//                   setEditingItem({
//                     ...editingItem,
//                     price_type: e.target.value,
//                   })
//                 }
//               />
//             </div>

//             <div className="lable">
//               <label>السعر</label>
//               <input
//                 type="text"
//                 value={editingItem.price || ""}
//                 onChange={(e) =>
//                   setEditingItem({ ...editingItem, price: e.target.value })
//                 }
//               />
//             </div>

//             <div className="lable">
//               <label>الوزن</label>
//               <input
//                 type="text"
//                 value={editingItem.weight || ""}
//                 onChange={(e) =>
//                   setEditingItem({ ...editingItem, weight: e.target.value })
//                 }
//               />
//             </div>

//             <div className="lable">
//               <label>العدد</label>
//               <input
//                 type="text"
//                 value={editingItem.quantity || ""}
//                 onChange={(e) =>
//                   setEditingItem({ ...editingItem, quantity: e.target.value })
//                 }
//               />
//             </div>

//             <div className="lable">
//               <label>نسبة المصنعية</label>
//               <input
//                 type="text"
//                 value={editingItem.manufacturing_rate || ""}
//                 onChange={(e) =>
//                   setEditingItem({
//                     ...editingItem,
//                     manufacturing_rate: e.target.value,
//                   })
//                 }
//               />
//             </div>

//             <div className="lable">
//               <label>البيان</label>
//               <input
//                 type="text"
//                 value={editingItem.note || ""}
//                 onChange={(e) =>
//                   setEditingItem({ ...editingItem, note: e.target.value })
//                 }
//               />
//             </div>

//             <div className="lable">
//               <label>الخصم</label>
//               <input
//                 type="text"
//                 value={editingItem.discount || ""}
//                 onChange={(e) =>
//                   setEditingItem({ ...editingItem, discount: e.target.value })
//                 }
//               />
//             </div>

//             <div className="lable">
//               <label>الضريبة</label>
//               <input
//                 type="text"
//                 value={editingItem.tax || ""}
//                 onChange={(e) =>
//                   setEditingItem({ ...editingItem, tax: e.target.value })
//                 }
//               />
//             </div>

//             <div className="lable">
//               <label>النوع</label>
//               <select
//                 value={editingItem.type || ""}
//                 onChange={(e) =>
//                   setEditingItem({ ...editingItem, type: e.target.value })
//                 }
//               >
//                 <option value="">اختر النوع</option>
//                 <option value="package">لفة</option>
//                 <option value="cutting">مقصوص</option>
//               </select>
//             </div>

//             <div className="buttons flexrow" style={{ marginTop: 12 }}>
//               <button
//                 type="button"
//                 className="buttonglobal bluebutton"
//                 onClick={handleSaveEdit}
//               >
//                 حفظ التعديل
//               </button>
//               <button
//                 type="button"
//                 className="buttonglobal"
//                 onClick={() => {
//                   setOpenEdit(false);
//                   setEditingItem(null);
//                   setEditingIndex(null);
//                 }}
//               >
//                 إلغاء
//               </button>
//             </div>
//           </div>
//         ) : (
//           <div style={{ padding: 16 }}>لا يوجد عنصر للتعديل.</div>
//         )}
//       </MainModal>

//       {/* حساب مبلغ الاستيراد*/}
//       <MainModal
//         isOpen={openIamount}
//         onClose={() => {
//           setOpenIamount(false);
//         }}
//         title="حساب مبلغ الاستيراد"
//         icon={<Add />}
//       >
//         <form action="">
//           <div className="lables flexrow">
//             <div className="lable full">
//               <label>مبلغ الدولار</label>
//               <input
//                 type="text"
//                 value={dollarAmount}
//                 onChange={(e) => setDollarAmount(e.target.value)}
//               />
//             </div>
//             <div className="lable full">
//               <label>سعر الصرف</label>
//               <input
//                 type="text"
//                 value={exchangeRate}
//                 onChange={(e) => setExchangeRate(e.target.value)}
//               />
//             </div>
//           </div>
//           <br />
//           <div className="lables flexrow">
//             <div className="lable full">
//               <label>جمارك</label>
//               <input
//                 type="text"
//                 value={customs}
//                 onChange={(e) => setCustoms(e.target.value)}
//               />
//             </div>
//             <div className="lable full">
//               <label>رسوم مصرفية</label>
//               <input
//                 type="text"
//                 value={bankFees}
//                 onChange={(e) => setBankFees(e.target.value)}
//               />
//             </div>
//           </div>

//           <br></br>
//           <button
//             type="button"
//             className="buttonglobal bluebutton full"
//             onClick={handleAddImportData} // الدالة اللي هتجمع القيم وتحفظها
//           >
//             اضافة
//           </button>
//         </form>
//       </MainModal>

//       {/* حساب الوزن بالبكرة*/}
//       <MainModal
//         isOpen={openW}
//         onClose={() => {
//           setOpenW(false);
//         }}
//         title="حساب الوزن بالبكرة"
//         icon={<Add />}
//       >
//         <form action="">
//           <div className="lables flexrow">
//             <div className="lable full">
//               <label>الطول</label>
//               <input
//                 type="text"
//                 value={length}
//                 onChange={(e) => setLength(e.target.value)}
//               />
//             </div>

//             <div className="lable full">
//               <label>العرض</label>
//               <input
//                 type="text"
//                 value={width}
//                 onChange={(e) => setWidth(e.target.value)}
//               />
//             </div>
//           </div>

//           <br />

//           <div className="lables flexrow">
//             <div className="lable full">
//               <label>الجرام</label>
//               <input
//                 type="text"
//                 value={gram}
//                 onChange={(e) => setGram(e.target.value)}
//               />
//             </div>

//             <div className="lable full">
//               <label>سعر المتر</label>
//               <input
//                 type="text"
//                 value={meterPrice}
//                 onChange={(e) => setMeterPrice(e.target.value)}
//               />
//             </div>
//           </div>

//           <br />

//           <div className="lables flexrow">
//             <div className="lable full">
//               <label>عدد اللفات</label>
//               <input
//                 type="text"
//                 value={rollCount}
//                 onChange={(e) => setRollCount(e.target.value)}
//               />
//             </div>

//             <div className="lable full">
//               <label>سعر الطن</label>
//               <input
//                 type="text"
//                 value={tonPrice}
//                 onChange={(e) => setTonPrice(e.target.value)}
//               />
//             </div>
//           </div>

//           <br />

//           <div className="lable full">
//             <label>ملاحظة</label>
//             <input
//               type="text"
//               value={note}
//               onChange={(e) => setNote(e.target.value)}
//             />
//           </div>

//           <br />

//           <button
//             type="button"
//             className="buttonglobal bluebutton full"
//             onClick={handleAddDetails}
//           >
//             إضافة
//           </button>
//         </form>
//       </MainModal>
//     </div>
//   );
// };

// export default Buy;

import "./Buy.css";
import { ClientsIcon } from "../icons/icons";
import LableData from "../Subcomponents/LableData";
import Number from "../Subcomponents/Number";
import { useState, useEffect } from "react";
import Success from "../Subcomponents/Success";
import { DeleteIcon, EdittIcon, Add } from "../icons/icons";
import TableView from "../Subcomponents/TableView";
import MainModal from "../MainModelP";

const Buy = () => {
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
  const [weight, setWeight] = useState("");
  const [quantity, setQuantity] = useState("");
  const [manufacturingrate, setManufacturingrate] = useState("");
  const [noteg, setNoteg] = useState("");
  const [discount, setDiscount] = useState("");
  const [tax, setTax] = useState("");
  const [type, setType] = useState("");
  /* حساب مبلغ الاستيراد*/
  const [openIamount, setOpenIamount] = useState(false);
  const [dollarAmount, setDollarAmount] = useState("");
  const [exchangeRate, setExchangeRate] = useState("");
  const [customs, setCustoms] = useState("");
  const [bankFees, setBankFees] = useState("");
  /* حساب وزن البكرة*/
  const [openW, setOpenW] = useState(false);
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [gram, setGram] = useState("");
  const [meterPrice, setMeterPrice] = useState("");
  const [rollCount, setRollCount] = useState("");
  const [tonPrice, setTonPrice] = useState("");
  const [note, setNote] = useState("");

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
          "https://backendtwo.mansourpack.com/api/client/index",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();
        // console.log("CLIENTS =", data.data);
        setClients(data.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchClients();
  }, []);

  // تغيير العميل المختار
  const handleSelectClient = (e) => {
    const id = e.target.value; // هنا STRING
    setSelectedClientId(id);

    const client = clients.find((c) => c.id == id); // لاحظ == مش ===
    // console.log("FOUND CLIENT =", client);

    setSelectedClient(client);
  };

  /*جلب الاصناف */
  const [recommendations, setRecommendations] = useState({
    recommended: [],
    others: [],
  });
  // const [selectedRecommendation, setSelectedRecommendation] = useState("");
  const [selectedItemId, setSelectedItemId] = useState(null); // موجود عندك
  const [selectedItemName, setSelectedItemName] = useState(""); // ⭐ جديد
  const fetchRecommendations = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `https://backendtwo.mansourpack.com/api/client/recommendation/${selectedClientId}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: token ? `Bearer ${token}` : "",
          },
        }
      );

      const data = await res.json();
      // console.log("RECOMMENDATIONS =", data);
      setRecommendations({
        recommended: data.recommended || [],
        others: data.others || [],
      });
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    if (!selectedClientId) return; // لو مفيش عميل مختار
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

    // أولاً: حاول نجيب الاسم من selectedItemName اللي خزناه عند اختيار المستخدم
    let itemName = selectedItemName || "";

    // لو لسه فاضي نحاول نبحث في recommendations (حالة نادرة لو استخدمت keyboard selection أو غيرها)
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

    // لو لسه فاضي ممكن نضع اسم افتراضي
    if (!itemName) itemName = "صنف غير معروف";

    const newItem = {
      name: itemName,
      item_id: selectedItemId, // ✅ الرقم الصح
      size: size || null,
      price_type: pricetype || null,
      price: parseFloat(price) || 0,
      weight: parseFloat(weight) || 0,
      quantity: parseFloat(quantity) || 0,
      manufacturing_rate: parseFloat(manufacturingrate) || 0,
      noteg: noteg || null,
      discount: parseFloat(discount) || 0,
      tax: parseFloat(tax) || 0,
      type: type || null,
    };

    const storedItems = JSON.parse(localStorage.getItem("purchaseItems")) || [];
    storedItems.push(newItem);
    localStorage.setItem("purchaseItems", JSON.stringify(storedItems));

    // افراغ الحقول
    setSelectedItemId(null);
    setSelectedItemName(""); // ⭐ نفرغ الاسم كمان
    setSize("");
    setPricetype("");
    setPrice("");
    setWeight("");
    setQuantity("");
    setManufacturingrate("");
    setNoteg("");
    setDiscount("");
    setTax("");
    setType("");
    setItems(storedItems);

    // إخفاء أي رسالة خطأ سابقة
    setError(null);

    console.log("تم إضافة عنصر جديد:", newItem);
  };

  /*عرض الداتا*/
  const [items, setItems] = useState([]);
  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("purchaseItems")) || [];
    setItems(storedItems);
  }, []); // هتنفذ مرة واحدة عند تحميل الصفحة

  const [page, setPage] = useState(1);
  const limit = 10;

  // قبل ما تبعت data للـ TableView نضيف _realIndex لكل عنصر
  const tableData = items.map((item, idx) => {
    const price = parseFloat(item.price) || 0;
    const weight = parseFloat(item.weight) || 0;
    const quantity = parseFloat(item.quantity) || 0;
    const discount = parseFloat(item.discount) || 0; // افتراضي 0
    const tax = parseFloat(item.tax) || 0; // افتراضي 0

    // الوزن الإجمالي
    const total_weight = quantity * weight;

    // السعر الإجمالي قبل الخصم
    let total_price_b = 0;
    if (item.price_type === "السعر بالطن") {
      total_price_b = total_weight * price;
    } else {
      total_price_b = quantity * price;
    }

    // السعر الإجمالي بعد الخصم
    let total_price = total_price_b;
    if (discount + tax !== 0) {
      total_price = total_price_b * (1 - discount / 100) * (1 + tax / 100);
    }

    return {
      ...item,
      _realIndex: idx,
      total_weight: total_weight.toFixed(2),
      total_price_b: total_price_b.toFixed(2),
      total_price: total_price.toFixed(2),
    };
  });

  // حساب إجمالي السعر بعد الخصم لكل العناصر
  const totalPriceAfterDiscount = tableData.reduce(
    (sum, item) => sum + parseFloat(item.total_price || 0),
    0
  );

  // تحديد حالة الدفع
  const payment_status =
    parseFloat(paid || 0) === totalPriceAfterDiscount ? "done" : "partial";

  const columns = [
    { label: "#", key: "index" },
    { label: "الصنف", key: "name" }, // ⭐ FIX: العرض سيكون من name
    { label: "المقاس", key: "size" },
    { label: "نوع السعر", key: "price_type" },
    { label: "السعر", key: "price" },
    { label: "الوزن", key: "weight" },
    { label: "العدد", key: "quantity" },
    { label: "المصنعية", key: "manufacturing_rate" },
    { label: "البيان", key: "noteg" },
    { label: "الخصم", key: "discount" },
    { label: "الضريبة", key: "tax" },
    { label: "النوع", key: "type" },
    { label: "اجمالي السعر قبل الخصم", key: "total_price_b" },
    { label: "اجمالي السعر بعد الخصم ", key: "total_price" },
    { label: "اجمالي الوزن", key: "total_weight" },
  ];

  const actions = [
    (row) => (
      <span
        onClick={() => {
          handleEditItem(row._realIndex); // استخدم _realIndex
        }}
        title="تعديل"
      >
        <EdittIcon style={{ cursor: "pointer" }} />
      </span>
    ),

    (row) => (
      <span
        onClick={() => {
          handleDeleteItem(row._realIndex); // استخدم _realIndex
        }}
        title="حذف"
      >
        <DeleteIcon style={{ cursor: "pointer" }} />
      </span>
    ),
  ];

  /*حذف*/
  const handleDeleteItem = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
    localStorage.setItem("purchaseItems", JSON.stringify(updatedItems));
  };

  /*تعديل*/
  const [editingItem, setEditingItem] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);

  const handleEditItem = (index) => {
    setEditingItem(items[index] ? { ...items[index] } : null);
    setEditingIndex(index);
    setOpenEdit(true); // افتح الـ modal للتعديل
  };

  const handleSaveEdit = () => {
    if (editingIndex === null || editingItem === null) {
      setOpenEdit(false);
      return;
    }
    const updatedItems = [...items];
    updatedItems[editingIndex] = editingItem;
    setItems(updatedItems);
    localStorage.setItem("purchaseItems", JSON.stringify(updatedItems));
    setEditingItem(null);
    setEditingIndex(null);
    setOpenEdit(false);
  };

  /* حساب مبلغ الاستيراد*/
  const handleAddImportData = () => {
    setSuccess(true);
    setOpenIamount(false); // تقفل المودال بعد الإضافة
    setTimeout(() => setSuccess(false), 3000);
  };

  /* حساب وزن البكرة*/
  const handleAddDetails = () => {
    setSuccess(true);
    setOpenW(false); // تقفل المودال بعد الإضافة
    setTimeout(() => setSuccess(false), 3000);
  };

  const sendData = async () => {
    const url = "https://backendtwo.mansourpack.com/api/purshase/store";

    if (!token) {
      console.error("TOKEN غير موجود!");
      setError("TOKEN غير موجود، الرجاء تسجيل الدخول.");
      return;
    }

    // التحقق من البيانات الأساسية
    if (!selectedClientId || selectedClientId === "") {
      setError("يجب اختيار عميل");
      return;
    }

    if (tableData.length === 0) {
      setError("يجب إضافة عناصر على الأقل");
      return;
    }

    // تحضير العناصر بالشكل الصحيح
    const finalItems = tableData.map((item) => {
      // تحويل البيانات إلى الأرقام المناسبة
      const baseItem = {
        item_id: parseInt(item.item_id) || 0,
        type: item.type || null,
        price_type: item.price_type || null,
        price: parseFloat(item.price) || 0,
        weight: parseFloat(item.weight) || 0,
        quantity: parseFloat(item.quantity) || 0,
        manufacturing_rate: parseFloat(item.manufacturing_rate) || 0,
        tax: parseFloat(item.tax) || 0,
        discount: parseFloat(item.discount) || 0,
        size: item.size ? parseFloat(item.size) : null,
        note_g: item.noteg || null, // توحيد الاسم
      };

      // حساب الوزن الإجمالي والسعر (إذا كان الباكيند يتوقعها)
      const total_weight =
        (parseFloat(item.quantity) || 0) * (parseFloat(item.weight) || 0);
      let total_price_b = 0;

      if (item.price_type === "السعر بالطن") {
        total_price_b = total_weight * (parseFloat(item.price) || 0);
      } else {
        total_price_b =
          (parseFloat(item.quantity) || 0) * (parseFloat(item.price) || 0);
      }

      const discountVal = parseFloat(item.discount) || 0;
      const taxVal = parseFloat(item.tax) || 0;
      let total_price = total_price_b;

      if (discountVal + taxVal !== 0) {
        total_price = total_price - (total_price_b * (discountVal + taxVal));
      }

      return {
        ...baseItem,
        total_weight,
        total_price_b,
        total_price,
        // الحقول التالية قد تكون عامة للفاتورة كلها، وليست لكل عنصر
        length: length || null,
        width: width || null,
        gram: gram || null,
        meter_price: meterPrice || null,
        roll_count: rollCount || null,
        ton_price: tonPrice || null,
        note: note || null,
        dollar_amount: dollarAmount || null,
        exchange_rate: exchangeRate || null,
        customs: customs || null,
        bank_fees: bankFees || null,
      };
    });

    const data = {
      client_id: parseInt(selectedClientId) || 0,
      permission_number: permissionNumber || null,
      date: date || null,
      payment_method: paymentMethod || null,
      payment_status: payment_status,
      paid: parseFloat(paid) || 0,
      items: finalItems,
    };

    console.log("DATA TO SEND:", JSON.stringify(data, null, 2)); // طباعة البيانات بشكل منظم

    try {
      // أضف Accept header لضمان أن السيرفر يرجع JSON
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      // تحقق من نوع الرد أولاً
      const contentType = response.headers.get("content-type");

      if (!contentType || !contentType.includes("application/json")) {
        // إذا لم يكن الرد JSON، اقرأه كنص
        const textResponse = await response.text();
        console.error(
          "Server returned non-JSON response:",
          textResponse.substring(0, 500)
        );

        // تحليل الخطأ بناءً على النص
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

      // إذا كان الرد JSON، فاستمر
      const result = await response.json();
      console.log("Result:", result);

      if (response.ok) {
        setSuccess(true);
        setResponseData(result);
        setError(null);
        // تنظيف البيانات بعد النجاح
        localStorage.removeItem("purchaseItems");
        setItems([]);
        setPermissionNumber("");
        setDate("");
        setPaid("");
        setPaymentMethod("");
        setSelectedClientId("");
        setSelectedClient(null);
        setDollarAmount("");
        setExchangeRate("");
        setCustoms("");
        setBankFees("");
        setLength("");
        setWidth("");
        setGram("");
        setMeterPrice("");
        setRollCount("");
        setTonPrice("");
        setNote("");
        setSize("");
        setPricetype("");
        setPrice("");
        setWeight("");
        setQuantity("");
        setManufacturingrate("");
        setNoteg("");
        setDiscount("");
        setTax("");
        setType("");
        setSelectedItemId(null);
        setSelectedItemName("");
        fetchRecommendations();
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


        <div className="one">
        {/* //معبومات العمليه */}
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
       {/*معلومات  الدفع */}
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
                </select>{" "}
              </div>
              <div className="lable full">
                <label htmlFor="">المدفوع</label>
                <input
                  type="number"
                  value={paid}
                  onChange={(e) => setPaid(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>



        <br></br>
        {/* //تفاصيل العميل */}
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
                      // لازم القيمة تكون نص رقم بس
                      const id = parseInt(e.target.value, 10);

                      console.log("VALUE FROM SELECT =", e.target.value);
                      console.log("TYPE =", typeof e.target.value);

                      setSelectedItemId(id);

                      // جلب اسم الصنف المعروض
                      const name =
                        e.target.options[e.target.selectedIndex].text;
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
                  <label htmlFor="">المقاس</label>
                  <input
                    type="text"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                  />{" "}
                </div>
                <div className="lable full">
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
                    </select>
                  </div>
                </div>
                <div className="lable full">
                  <label htmlFor="">السعر</label>
                  <input
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>
              </div>
              <br></br>
              <div className="lables">
                <div className="lable">
                  <label htmlFor="">الوزن</label>
                  <input
                    type="number"
                    step="0.01"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                  />
                </div>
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
                  <label htmlFor="">البيان</label>
                  <input
                    type="text"
                    value={noteg}
                    onChange={(e) => setNoteg(e.target.value)}
                  />
                </div>
              </div>
              <br></br>

              <div className="lables">
                <div className="lable full">
                  <label htmlFor="">قيمة الخصم</label>
                  <input
                    type="number"
                    step="0.01"
                    max="0.9"
                    value={discount}
                    onChange={(e) => {
                      let v = parseFloat(e.target.value);

                      if (v > 0.9) v = 0.9; // منع أي قيمة أكبر من 0.9
                      if (v < 0 || isNaN(v)) v = 0; // منع القيم السالبة

                      setDiscount(v);
                    }}
                  />
                </div>

                <div className="lable full">
                  <label htmlFor="">ضريبة أرباح تجارية</label>
                  <input
                    type="number"
                    step="0.01"
                    max="0.9"
                    value={tax}
                    onChange={(e) => {
                      let v = parseFloat(e.target.value);

                      if (v > 0.9) v = 0.9;
                      if (v < 0 || isNaN(v)) v = 0;

                      setTax(v);
                    }}
                  />
                </div>

                <div className="lable full">
                  <label htmlFor="">النوع</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                  >
                    <option value="" disabled>
                      اختر النوع
                    </option>
                    <option value="package">لفة</option>
                    <option value="cutting">مقصوص</option>
                  </select>
                </div>
              </div>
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
          <button
            type="button"
            className="buttonglobal orangebutton"
            onClick={() => setOpenIamount(true)}
          >
            حساب مبلغ الاستيراد
          </button>

          <button
            type="button"
            className="buttonglobal fayroz"
            onClick={() => setOpenW(true)}
          >
            حساب وزن البكرة
          </button>
          <button type="button" className="buttonglobal red">
            حساب الوزن بالكيلو
          </button>
        </div>
              <br></br>

              <TableView
                tableId="table-to-print"
                columns={columns}
                data={tableData.slice((page - 1) * limit, page * limit)} // <-- هنا
                page={page}
                total={items.length}
                limit={limit}
                onPageChange={(p) => setPage(p)}
                actions={actions}
              />
            </div>
        </div>
        
       <div className="save">
        <button
          type="button"
          className="buttonglobal bluebutton"
          onClick={sendData}
        >
          حفظ المطلوب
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
        {/* Popup content: لو فيه editingItem نظهر الفورم */}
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
              <label>البيان</label>
              <input
                type="text"
                value={editingItem.noteg || ""}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, noteg: e.target.value })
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
              <label>الضريبة</label>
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

      {/* حساب مبلغ الاستيراد*/}
      <MainModal
        isOpen={openIamount}
        onClose={() => {
          setOpenIamount(false);
        }}
        title="حساب مبلغ الاستيراد"
        icon={<Add />}
      >
        <form action="">
          <div className="lables flexrow">
            <div className="lable full">
              <label>مبلغ الدولار</label>
              <input
                type="number"
                step="0.01"
                value={dollarAmount}
                onChange={(e) => setDollarAmount(e.target.value)}
              />
            </div>
            <div className="lable full">
              <label>سعر الصرف</label>
              <input
                type="number"
                step="0.01"
                value={exchangeRate}
                onChange={(e) => setExchangeRate(e.target.value)}
              />
            </div>
          </div>
          <br />
          <div className="lables flexrow">
            <div className="lable full">
              <label>جمارك</label>
              <input
                type="number"
                step="0.01"
                value={customs}
                onChange={(e) => setCustoms(e.target.value)}
              />
            </div>
            <div className="lable full">
              <label>رسوم مصرفية</label>
              <input
                type="number"
                step="0.01"
                value={bankFees}
                onChange={(e) => setBankFees(e.target.value)}
              />
            </div>
          </div>

          <br></br>
          <button
            type="button"
            className="buttonglobal bluebutton full"
            onClick={handleAddImportData}
          >
            اضافة
          </button>
        </form>
      </MainModal>

      {/* حساب الوزن بالبكرة*/}
      <MainModal
        isOpen={openW}
        onClose={() => {
          setOpenW(false);
        }}
        title="حساب الوزن بالبكرة"
        icon={<Add />}
      >
        <form action="">
          <div className="lables flexrow">
            <div className="lable full">
              <label>الطول</label>
              <input
                type="number"
                step="0.01"
                value={length}
                onChange={(e) => setLength(e.target.value)}
              />
            </div>

            <div className="lable full">
              <label>العرض</label>
              <input
                type="number"
                step="0.01"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
              />
            </div>
          </div>

          <br />

          <div className="lables flexrow">
            <div className="lable full">
              <label>الجرام</label>
              <input
                type="number"
                step="0.01"
                value={gram}
                onChange={(e) => setGram(e.target.value)}
              />
            </div>

            <div className="lable full">
              <label>سعر المتر</label>
              <input
                type="number"
                step="0.01"
                value={meterPrice}
                onChange={(e) => setMeterPrice(e.target.value)}
              />
            </div>
          </div>

          <br />

          <div className="lables flexrow">
            <div className="lable full">
              <label>عدد اللفات</label>
              <input
                type="number"
                step="0.01"
                value={rollCount}
                onChange={(e) => setRollCount(e.target.value)}
              />
            </div>

            <div className="lable full">
              <label>سعر الطن</label>
              <input
                type="number"
                step="0.01"
                value={tonPrice}
                onChange={(e) => setTonPrice(e.target.value)}
              />
            </div>
          </div>

          <br />

          <div className="lable full">
            <label>ملاحظة</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <br />

          <button
            type="button"
            className="buttonglobal bluebutton full"
            onClick={handleAddDetails}
          >
            إضافة
          </button>
        </form>
      </MainModal>
    </div>
  );
};

export default Buy;
