// import { useState, useEffect } from "react";
// import SideBarHR from "../components/SideBarHR";
// import NavNotification from "./../../components/NavNotification";
// import Operations from "./../../components/Operations";
// import {
//   RecordIcon,
//   ClearIcon,
//   EdittIcon,
//   DeleteIcon,
//   Add,
// } from "../../components/icons/icons";
// import TableView from "./../../components/Subcomponents/TableView";
// import MainModal from "./../../components/MainModelP";
// import Discount from "../components/Discount";
// import Addition from "./../components/Addition";
// import Advance from "./../components/Advance";
// import MonyCard from "./../components/MonyCard";
// import SuccessEdite from './../../components/Subcomponents/SuccessEdite';
// import Delete from './../../components/Subcomponents/Delete';

// const DeductionsAdditionsHR = () => {
//   const [open, setOpen] = useState(false);
//   const [userType, setUserType] = useState("discount");
  
//   /*حالات التعديل*/
//   const [openadv, setOpenadv] = useState(false);
//   const [opendis, setOpendis] = useState(false);
//   const [openadd, setOpenadd] = useState(false);
  
//   /*حالات الحذف والنجاح*/
//   const [openDelete, setOpenDelete] = useState(false);
//   const [successedit, setSuccessedit] = useState(false);
  
//   /*العناصر المحددة*/
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [selectedType, setSelectedType] = useState("");
  
//   /*الجدول*/
//   const [page, setPage] = useState(1);
//   const limit = 10;
  
//   /*حالات البيانات*/
//   const [advancesData, setAdvancesData] = useState([]);
//   const [deductionsData, setDeductionsData] = useState([]);
//   const [bonusesData, setBonusesData] = useState([]);
//   const [filteredItems, setFilteredItems] = useState([]);
  
//   /*فلترة التاريخ*/
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
  
//   /*حالات العرض*/
//   const [viewMode, setViewMode] = useState("table");
//   const [activeTable, setActiveTable] = useState("addition");
//   const [loading, setLoading] = useState(false);

//   // التوكن
//   const token = localStorage.getItem("token");

//   /*جلب بيانات السلفة*/
//   const fetchAdvances = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch("https://backendthree.mansourpack.com/api/hr/advancesIndex", {
//         headers: {
//           "Authorization": `Bearer ${token}`,
//           "Content-Type": "application/json"
//         }
//       });
//       const data = await response.json();
//       if (data.data) {
//         const formattedData = data.data.map((item, index) => ({
//           ...item,
//           index: index + 1,
//           name: item.employee?.name || "غير معروف",
//         }));
//         setAdvancesData(formattedData);
//       }
//     } catch (error) {
//       console.error("Error fetching advances:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   /*جلب بيانات الخصم*/
//   const fetchDeductions = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch("https://backendthree.mansourpack.com/api/hr/deductionsIndex", {
//         headers: {
//           "Authorization": `Bearer ${token}`,
//           "Content-Type": "application/json"
//         }
//       });
//       const data = await response.json();
//       if (data.data) {
//         const formattedData = data.data.map((item, index) => ({
//           ...item,
//           index: index + 1,
//           name: item.employee?.name || "غير معروف",
//         }));
//         setDeductionsData(formattedData);
//       }
//     } catch (error) {
//       console.error("Error fetching deductions:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   /*جلب بيانات المكافأة*/
//   const fetchBonuses = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch("https://backendthree.mansourpack.com/api/hr/bonusesIndex", {
//         headers: {
//           "Authorization": `Bearer ${token}`,
//           "Content-Type": "application/json"
//         }
//       });
//       const data = await response.json();
//       if (data.data) {
//         const formattedData = data.data.map((item, index) => ({
//           ...item,
//           index: index + 1,
//           name: item.employee?.name || "غير معروف",
//         }));
//         setBonusesData(formattedData);
//       }
//     } catch (error) {
//       console.error("Error fetching bonuses:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   /*فلترة حسب التاريخ*/
//   const filterByDate = (data) => {
//     if (!startDate && !endDate) return data;
    
//     return data.filter(item => {
//       const itemDate = new Date(item.created_at);
//       const start = startDate ? new Date(startDate) : null;
//       const end = endDate ? new Date(endDate) : null;
      
//       let pass = true;
//       if (start) {
//         pass = pass && itemDate >= start;
//       }
//       if (end) {
//         const endDatePlusOne = new Date(end);
//         endDatePlusOne.setDate(endDatePlusOne.getDate() + 1);
//         pass = pass && itemDate <= endDatePlusOne;
//       }
//       return pass;
//     });
//   };

//   /*فتح نافذة التعديل*/
//   const handleEdit = (item) => {
//     setSelectedItem(item);
//     switch(activeTable) {
//       case "advance":
//         setOpenadv(true);
//         break;
//       case "discount":
//         setOpendis(true);
//         break;
//       case "addition":
//         setOpenadd(true);
//         break;
//       default:
//         break;
//     }
//   };

//   /*فتح نافذة الحذف*/
//   const handleDeleteClick = (item) => {
//     setSelectedItem(item);
//     setSelectedType(activeTable);
//     setOpenDelete(true);
//   };

//   /*إعادة تعيين الفلتر*/
//   const resetFilter = () => {
//     setStartDate("");
//     setEndDate("");
//   };

//   /*تحديث البيانات عند تغيير النوع النشط*/
//   useEffect(() => {
//     switch(activeTable) {
//       case "advance":
//         fetchAdvances();
//         break;
//       case "discount":
//         fetchDeductions();
//         break;
//       case "addition":
//         fetchBonuses();
//         break;
//       default:
//         break;
//     }
//   }, [activeTable]);

//   /*تحديث البيانات المفلترة عند تغيير البيانات أو التاريخ*/
//   useEffect(() => {
//     let data = [];
//     switch(activeTable) {
//       case "advance":
//         data = advancesData;
//         break;
//       case "discount":
//         data = deductionsData;
//         break;
//       case "addition":
//         data = bonusesData;
//         break;
//       default:
//         break;
//     }
    
//     const filtered = filterByDate(data);
//     setFilteredItems(filtered);
//     setPage(1);
//   }, [advancesData, deductionsData, bonusesData, startDate, endDate, activeTable]);

//   /*الحذف*/
//   const handleDelete = async () => {
//     if (!selectedItem || !selectedType) return;
    
//     let url = "";
//     switch(selectedType) {
//       case "advance":
//         url = `https://backendthree.mansourpack.com/api/hr/deleteAdvance/${selectedItem.id}`;
//         break;
//       case "discount":
//         url = `https://backendthree.mansourpack.com/api/hr/deleteDeduction/${selectedItem.id}`;
//         break;
//       case "addition":
//         url = `https://backendthree.mansourpack.com/api/hr/deleteBonus/${selectedItem.id}`;
//         break;
//       default:
//         return;
//     }
    
//     try {
//       const response = await fetch(url, {
//         method: "DELETE",
//         headers: {
//           "Authorization": `Bearer ${token}`,
//           "Content-Type": "application/json"
//         }
//       });
      
//       const data = await response.json();
//       if (response.ok) {
//         // إعادة تحميل البيانات
//         switch(activeTable) {
//           case "advance":
//             fetchAdvances();
//             break;
//           case "discount":
//             fetchDeductions();
//             break;
//           case "addition":
//             fetchBonuses();
//             break;
//           default:
//             break;
//         }
//         setOpenDelete(false);
//       } else {
//         console.error("Error deleting:", data);
//       }
//     } catch (error) {
//       console.error("Error deleting:", error);
//     }
//   };

//   /*التعديل*/
//   const handleEditSubmit = async (formData) => {
//     if (!selectedItem) return;
    
//     let url = "";
//     switch(activeTable) {
//       case "advance":
//         url = `https://backendthree.mansourpack.com/api/hr/updateAdvance/${selectedItem.id}`;
//         break;
//       case "discount":
//         url = `https://backendthree.mansourpack.com/api/hr/updateDeduction/${selectedItem.id}`;
//         break;
//       case "addition":
//         url = `https://backendthree.mansourpack.com/api/hr/updateBonus/${selectedItem.id}`;
//         break;
//       default:
//         return;
//     }
    
//     try {
//       const response = await fetch(url, {
//         method: "POST",
//         headers: {
//           "Authorization": `Bearer ${token}`,
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify(formData)
//       });
      
//       const data = await response.json();
//       if (response.ok) {
//         // إعادة تحميل البيانات
//         switch(activeTable) {
//           case "advance":
//             fetchAdvances();
//             setOpenadv(false);
//             break;
//           case "discount":
//             fetchDeductions();
//             setOpendis(false);
//             break;
//           case "addition":
//             fetchBonuses();
//             setOpenadd(false);
//             break;
//           default:
//             break;
//         }
        
//         // عرض رسالة النجاح
//         setSuccessedit(true);
//         setTimeout(() => {
//           setSuccessedit(false);
//         }, 3000);
//       } else {
//         console.error("Error updating:", data);
//       }
//     } catch (error) {
//       console.error("Error updating:", error);
//     }
//   };

//   /*أعمدة وأحداث السلفة*/
//   const columnsadv = [
//     { label: "#", key: "index" },
//     { label: "اسم الموظف", key: "name" },
//     { label: " اجمالي المبلغ", key: "total_amount" },
//     { label: "الدفعة الشهرية", key: "monthly_amount" },
//     { label: "عدد الشهور", key: "months" },
//     { label: "المبلغ المدفوع", key: "paid_months" },
//     { label: "المبلغ المتبقي", key: "remaining_amount" },
//     { label: "الحالة", key: "status" },
//     { label: "السبب", key: "reason" },
//     { label: "تاريخ البداية", key: "start_month" },
//     { label: "تاريخ النهاية", key: "end_month" },
//     { label: "تاريخ الاضافة", key: "created_at" },
//   ];
  
//   const actionsadv = [
//     (row) => (
//       <span onClick={() => handleEdit(row)}>
//         <EdittIcon style={{ cursor: "pointer" }} />
//       </span>
//     ),
//     (row) => (
//       <span onClick={() => handleDeleteClick(row)}>
//         <DeleteIcon style={{ cursor: "pointer", color: "red" }} />
//       </span>
//     ),
//   ];

//   /*أعمدة وأحداث الخصم*/
//   const columnsdis = [
//     { label: "#", key: "index" },
//     { label: "اسم الموظف", key: "name" },
//     { label: "المبلغ المخصوم", key: "amount" },
//     { label: "السبب", key: "reason" },
//     { label: "تاريخ البداية", key: "start_month" },
//     { label: "تاريخ النهاية", key: "end_month" },
//     { label: "تاريخ الاضافة", key: "created_at" },
//   ];
  
//   const actionsdis = [
//     (row) => (
//       <span onClick={() => handleEdit(row)}>
//         <EdittIcon style={{ cursor: "pointer" }} />
//       </span>
//     ),
//     (row) => (
//       <span onClick={() => handleDeleteClick(row)}>
//         <DeleteIcon style={{ cursor: "pointer", color: "red" }} />
//       </span>
//     ),
//   ];

//   /*أعمدة وأحداث المكافأة*/
//   const columnsadd = [
//     { label: "#", key: "index" },
//     { label: "اسم الموظف", key: "name" },
//     { label: "المبلغ المضاف", key: "amount" },
//     { label: "السبب", key: "reason" },
//     { label: "تاريخ البداية", key: "start_month" },
//     { label: "تاريخ النهاية", key: "end_month" },
//     { label: "تاريخ الاضافة", key: "created_at" },
//   ];
  
//   const actionsadd = [
//     (row) => (
//       <span onClick={() => handleEdit(row)}>
//         <EdittIcon style={{ cursor: "pointer" }} />
//       </span>
//     ),
//     (row) => (
//       <span onClick={() => handleDeleteClick(row)}>
//         <DeleteIcon style={{ cursor: "pointer", color: "red" }} />
//       </span>
//     ),
//   ];

//   /*التحويل بين الكارد والجدول*/
//   const handleToggleView = () => {
//     setViewMode(viewMode === "table" ? "card" : "table");
//   };

//   /*دوال الأحداث للكارد*/
//   const handleCardView = (data) => {
//     console.log("View", data);
//   };

//   const handleCardEdit = (data) => {
//     handleEdit(data);
//   };

//   const handleCardDelete = (data) => {
//     handleDeleteClick(data);
//   };

//   return (
//     <div className="homep">
//       <SideBarHR />
//       <NavNotification />
//       <Operations
//         title="قائمة الخصومات والاضافات"
//         icon={<RecordIcon />}
//         actions={
//           <>
//             <button
//               onClick={() => {
//                 setActiveTable("addition");
//               }}
//               className="buttonglobal orange"
//             >
//               مكافأة
//             </button>

//             <button
//               onClick={() => {
//                 setActiveTable("discount");
//               }}
//               className="buttonglobal redc"
//             >
//               خصم
//             </button>

//             <button
//               onClick={() => {
//                 setActiveTable("advance");
//               }}
//               className="buttonglobal yellow"
//             >
//               سلفة
//             </button>
//             <button
//               onClick={() => setOpen(true)}
//               className="buttonglobal bluebutton"
//             >
//               إضافة جديد
//             </button>
//             <button className="buttonglobal banfseg" onClick={handleToggleView}>
//               {viewMode === "table" ? "عرض كروت" : "عرض جدول"}
//             </button>
//           </>
//         }
//         filters={
//           <div className="bodyoperation">
//             <div className="filters">
//               <div className="filter">
//                 <label>من تاريخ</label>
//                 <input 
//                   type="date" 
//                   value={startDate}
//                   onChange={(e) => setStartDate(e.target.value)}
//                 />
//               </div>
//               <div className="filter">
//                 <label>الى تاريخ</label>
//                 <input 
//                   type="date" 
//                   value={endDate}
//                   onChange={(e) => setEndDate(e.target.value)}
//                 />
//               </div>
//             </div>

//             <div className="SC">
//               <button
//                 className="operabut"
//                 style={{ backgroundColor: "#62b7e5" }}
//                 onClick={resetFilter}
//               >
//                 <ClearIcon />
//               </button>
//             </div>
//           </div>
//         }
//       />
      
//       <MainModal
//         isOpen={open}
//         onClose={() => setOpen(false)}
//         title="اضافة خصم او مكافأة او سلفة جديدة"
//         icon={<Add />}
//       >
//         <div className="divider"></div>
//         <div className="choose borderdiv">
//           <p>نوع العملية</p>
//           <div className="check">
//             <label className="custom-radio">
//               <input
//                 type="radio"
//                 name="payment"
//                 value="discounter"
//                 checked={userType === "discount"}
//                 onChange={() => setUserType("discount")}
//               />
//               <span className="circle"></span>
//               خصم
//             </label>

//             <label className="custom-radio">
//               <input
//                 type="radio"
//                 name="payment"
//                 value="bonuser"
//                 checked={userType === "bonus"}
//                 onChange={() => setUserType("bonus")}
//               />
//               <span className="circle"></span>
//               مكافأة
//             </label>

//             <label className="custom-radio">
//               <input
//                 type="radio"
//                 name="payment"
//                 value="advanceer"
//                 checked={userType === "advance"}
//                 onChange={() => setUserType("advance")}
//               />
//               <span className="circle"></span>
//               سلفة
//             </label>
//           </div>
//         </div>
//         {userType === "discount" && <Discount />}
//         {userType === "bonus" && <Addition />}
//         {userType === "advance" && <Advance />}
//       </MainModal>

//       {/* Loading State */}
//       {loading && (
//         <div style={{ textAlign: "center", padding: "20px" }}>
//           جاري تحميل البيانات...
//         </div>
//       )}

//       {/* ================== TABLE VIEW ================== */}
//       {!loading && viewMode === "table" && activeTable === "addition" && (
//         <TableView
//           tableId="table-to-print"
//           columns={columnsadd}
//           data={filteredItems.slice((page - 1) * limit, page * limit)}
//           page={page}
//           total={filteredItems.length}
//           limit={limit}
//           onPageChange={setPage}
//           actions={actionsadd}
//         />
//       )}

//       {!loading && viewMode === "table" && activeTable === "advance" && (
//         <TableView
//           tableId="table-to-print"
//           columns={columnsadv}
//           data={filteredItems.slice((page - 1) * limit, page * limit)}
//           page={page}
//           total={filteredItems.length}
//           limit={limit}
//           onPageChange={setPage}
//           actions={actionsadv}
//         />
//       )}

//       {!loading && viewMode === "table" && activeTable === "discount" && (
//         <TableView
//           tableId="table-to-print"
//           columns={columnsdis}
//           data={filteredItems.slice((page - 1) * limit, page * limit)}
//           page={page}
//           total={filteredItems.length}
//           limit={limit}
//           onPageChange={setPage}
//           actions={actionsdis}
//         />
//       )}

//       {/* ================== CARD VIEW ================== */}
//       {!loading && viewMode === "card" && (
//         <div className="Gside gridrow">
//           {filteredItems.map((item) => (
//             <MonyCard 
//               key={item.id} 
//               data={item} 
//               type={activeTable}
//               onView={() => handleCardView(item)}
//               onEdit={() => handleCardEdit(item)}
//               onDelete={() => handleCardDelete(item)}
//             />
//           ))}
//         </div>
//       )}

//       {/* تعديل السلفة */}
//       <MainModal
//         isOpen={openadv}
//         onClose={() => setOpenadv(false)}
//         title="تعديل سلفة الموظف"
//         icon={<Add />}
//       >
//         {/* هنا يمكنك وضع نموذج تعديل السلفة مع البيانات الأولية */}
//         <div style={{ padding: "20px" }}>
//           <p>تعديل سلفة للموظف: {selectedItem?.name}</p>
//           <button 
//             onClick={() => handleEditSubmit({ /* بيانات النموذج */ })}
//             style={{
//               padding: "10px 20px",
//               backgroundColor: "#4caf50",
//               color: "white",
//               border: "none",
//               borderRadius: "4px",
//               cursor: "pointer"
//             }}
//           >
//             حفظ التعديلات
//           </button>
//         </div>
//       </MainModal>

//       {/* تعديل الخصم */}
//       <MainModal
//         isOpen={opendis}
//         onClose={() => setOpendis(false)}
//         title="تعديل خصم الموظف"
//         icon={<Add />}
//       >
//         <div style={{ padding: "20px" }}>
//           <p>تعديل خصم للموظف: {selectedItem?.name}</p>
//           <button 
//             onClick={() => handleEditSubmit({ /* بيانات النموذج */ })}
//             style={{
//               padding: "10px 20px",
//               backgroundColor: "#4caf50",
//               color: "white",
//               border: "none",
//               borderRadius: "4px",
//               cursor: "pointer"
//             }}
//           >
//             حفظ التعديلات
//           </button>
//         </div>
//       </MainModal>

//       {/* تعديل المكافأة */}
//       <MainModal
//         isOpen={openadd}
//         onClose={() => setOpenadd(false)}
//         title="تعديل مكافأة الموظف"
//         icon={<Add />}
//       >
//         <div style={{ padding: "20px" }}>
//           <p>تعديل مكافأة للموظف: {selectedItem?.name}</p>
//           <button 
//             onClick={() => handleEditSubmit({ /* بيانات النموذج */ })}
//             style={{
//               padding: "10px 20px",
//               backgroundColor: "#4caf50",
//               color: "white",
//               border: "none",
//               borderRadius: "4px",
//               cursor: "pointer"
//             }}
//           >
//             حفظ التعديلات
//           </button>
//         </div>
//       </MainModal>

//       {/* رسالة النجاح */}
//       {successedit && <SuccessEdite />}

//       {/* نافذة الحذف */}
//       {openDelete && (
//         <Delete
//           isOpen={openDelete}
//           onClose={() => setOpenDelete(false)}
//           onConfirm={handleDelete}
//         />
//       )}
//     </div>
//   );
// };

// export default DeductionsAdditionsHR;


import { useState, useEffect } from "react";
import SideBarHR from "../components/SideBarHR";
import NavNotification from "./../../components/NavNotification";
import Operations from "./../../components/Operations";
import {
  RecordIcon,
  ClearIcon,
  EdittIcon,
  DeleteIcon,
  Add,
} from "../../components/icons/icons";
import TableView from "./../../components/Subcomponents/TableView";
import MainModal from "./../../components/MainModelP";
import Discount from "../components/Discount";
import Addition from "./../components/Addition";
import Advance from "./../components/Advance";
import MonyCard from "./../components/MonyCard";
import SuccessEdite from './../../components/Subcomponents/SuccessEdite';
import Delete from './../../components/Subcomponents/Delete';

const DeductionsAdditionsHR = () => {
  const [open, setOpen] = useState(false);
  const [userType, setUserType] = useState("discount");
  
  /*حالات التعديل*/
  const [openadv, setOpenadv] = useState(false);
  const [opendis, setOpendis] = useState(false);
  const [openadd, setOpenadd] = useState(false);
  
  /*حالات الحذف والنجاح*/
  const [openDelete, setOpenDelete] = useState(false);
  const [successedit, setSuccessedit] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  
  /*العناصر المحددة*/
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedType, setSelectedType] = useState("");
  
  /*الجدول*/
  const [page, setPage] = useState(1);
  const limit = 10;
  
  /*حالات البيانات*/
  const [advancesData, setAdvancesData] = useState([]);
  const [deductionsData, setDeductionsData] = useState([]);
  const [bonusesData, setBonusesData] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  
  /*فلترة التاريخ*/
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  
  /*حالات العرض*/
  const [viewMode, setViewMode] = useState("table");
  const [activeTable, setActiveTable] = useState("addition");
  const [loading, setLoading] = useState(false);

  // التوكن
  const token = localStorage.getItem("token");

  /*جلب بيانات السلفة*/
  const fetchAdvances = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://backendthree.mansourpack.com/api/hr/advancesIndex", {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });
      const data = await response.json();
      if (data.data) {
        const formattedData = data.data.map((item, index) => ({
          ...item,
          index: index + 1,
          name: item.employee?.name || "غير معروف",
        }));
        setAdvancesData(formattedData);
      }
    } catch (error) {
      console.error("Error fetching advances:", error);
    } finally {
      setLoading(false);
    }
  };

  /*جلب بيانات الخصم*/
  const fetchDeductions = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://backendthree.mansourpack.com/api/hr/deductionsIndex", {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });
      const data = await response.json();
      if (data.data) {
        const formattedData = data.data.map((item, index) => ({
          ...item,
          index: index + 1,
          name: item.employee?.name || "غير معروف",
        }));
        setDeductionsData(formattedData);
      }
    } catch (error) {
      console.error("Error fetching deductions:", error);
    } finally {
      setLoading(false);
    }
  };

  /*جلب بيانات المكافأة*/
  const fetchBonuses = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://backendthree.mansourpack.com/api/hr/bonusesIndex", {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });
      const data = await response.json();
      if (data.data) {
        const formattedData = data.data.map((item, index) => ({
          ...item,
          index: index + 1,
          name: item.employee?.name || "غير معروف",
        }));
        setBonusesData(formattedData);
      }
    } catch (error) {
      console.error("Error fetching bonuses:", error);
    } finally {
      setLoading(false);
    }
  };

  /*فلترة حسب التاريخ*/
  const filterByDate = (data) => {
    if (!startDate && !endDate) return data;
    
    return data.filter(item => {
      const itemDate = new Date(item.created_at);
      const start = startDate ? new Date(startDate) : null;
      const end = endDate ? new Date(endDate) : null;
      
      let pass = true;
      if (start) {
        pass = pass && itemDate >= start;
      }
      if (end) {
        const endDatePlusOne = new Date(end);
        endDatePlusOne.setDate(endDatePlusOne.getDate() + 1);
        pass = pass && itemDate <= endDatePlusOne;
      }
      return pass;
    });
  };

  /*فتح نافذة التعديل*/
  const handleEdit = (item) => {
    setSelectedItem(item);
    switch(activeTable) {
      case "advance":
        setOpenadv(true);
        break;
      case "discount":
        setOpendis(true);
        break;
      case "addition":
        setOpenadd(true);
        break;
      default:
        break;
    }
  };

  /*فتح نافذة الحذف*/
  const handleDeleteClick = (item) => {
    setSelectedItem(item);
    setSelectedType(activeTable);
    setOpenDelete(true);
  };

  /*إعادة تعيين الفلتر*/
  const resetFilter = () => {
    setStartDate("");
    setEndDate("");
  };

  /*تحديث البيانات عند تغيير النوع النشط*/
  useEffect(() => {
    switch(activeTable) {
      case "advance":
        fetchAdvances();
        break;
      case "discount":
        fetchDeductions();
        break;
      case "addition":
        fetchBonuses();
        break;
      default:
        break;
    }
  }, [activeTable]);

  /*تحديث البيانات المفلترة عند تغيير البيانات أو التاريخ*/
  useEffect(() => {
    let data = [];
    switch(activeTable) {
      case "advance":
        data = advancesData;
        break;
      case "discount":
        data = deductionsData;
        break;
      case "addition":
        data = bonusesData;
        break;
      default:
        break;
    }
    
    const filtered = filterByDate(data);
    setFilteredItems(filtered);
    setPage(1);
  }, [advancesData, deductionsData, bonusesData, startDate, endDate, activeTable]);

  /*الحذف*/
  const handleDelete = async () => {
    if (!selectedItem || !selectedType) return;
    
    let url = "";
    let itemName = "";
    
    switch(selectedType) {
      case "advance":
        url = `https://backendthree.mansourpack.com/api/hr/deleteAdvance/${selectedItem.employee_id}`;
        itemName = "سلفة";
        break;
      case "discount":
        url = `https://backendthree.mansourpack.com/api/hr/deleteDeduction/${selectedItem.employee_id}`;
        itemName = "خصم";
        break;
      case "addition":
        url = `https://backendthree.mansourpack.com/api/hr/deleteBonus/${selectedItem.employee_id}`;
        itemName = "مكافأة";
        break;
      default:
        return;
    }
    
    try {
      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });
      
      const data = await response.json();
      if (response.ok) {
        // إعادة تحميل البيانات
        switch(selectedType) {
          case "advance":
            fetchAdvances();
            break;
          case "discount":
            fetchDeductions();
            break;
          case "addition":
            fetchBonuses();
            break;
          default:
            break;
        }
        
        // عرض رسالة النجاح
        setSuccessMessage(`تم حذف ${itemName} للموظف ${selectedItem.name} بنجاح`);
        setSuccessedit(true);
        setOpenDelete(false);
        
        setTimeout(() => {
          setSuccessedit(false);
          setSuccessMessage("");
        }, 3000);
      } else {
        console.error("Error deleting:", data);
        alert("حدث خطأ أثناء الحذف");
      }
    } catch (error) {
      console.error("Error deleting:", error);
      alert("حدث خطأ في الاتصال بالسيرفر");
    }
  };

  /*التعديل - السلفة*/
  const handleAdvanceSubmit = async (formData) => {
    if (!selectedItem) return;
    
    const url = `https://backendthree.mansourpack.com/api/hr/updateAdvance/${selectedItem.employee_id}`;
    
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      if (response.ok) {
        fetchAdvances();
        setOpenadv(false);
        
        // عرض رسالة النجاح
        setSuccessMessage("تم تعديل السلفة بنجاح");
        setSuccessedit(true);
        
        setTimeout(() => {
          setSuccessedit(false);
          setSuccessMessage("");
        }, 3000);
      } else {
        console.error("Error updating advance:", data);
        alert("حدث خطأ أثناء التعديل");
      }
    } catch (error) {
      console.error("Error updating advance:", error);
      alert("حدث خطأ في الاتصال بالسيرفر");
    }
  };

  /*التعديل - الخصم*/
  const handleDiscountSubmit = async (formData) => {
    if (!selectedItem) return;
    
    const url = `https://backendthree.mansourpack.com/api/hr/updateDeduction/${selectedItem.employee_id}`;
    
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      if (response.ok) {
        fetchDeductions();
        setOpendis(false);
        
        // عرض رسالة النجاح
        setSuccessMessage("تم تعديل الخصم بنجاح");
        setSuccessedit(true);
        
        setTimeout(() => {
          setSuccessedit(false);
          setSuccessMessage("");
        }, 3000);
      } else {
        console.error("Error updating deduction:", data);
        alert("حدث خطأ أثناء التعديل");
      }
    } catch (error) {
      console.error("Error updating deduction:", error);
      alert("حدث خطأ في الاتصال بالسيرفر");
    }
  };

  /*التعديل - المكافأة*/
  const handleBonusSubmit = async (formData) => {
    if (!selectedItem) return;
    
    const url = `https://backendthree.mansourpack.com/api/hr/updateBonus/${selectedItem.employee_id}`;
    
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      if (response.ok) {
        fetchBonuses();
        setOpenadd(false);
        
        // عرض رسالة النجاح
        setSuccessMessage("تم تعديل المكافأة بنجاح");
        setSuccessedit(true);
        
        setTimeout(() => {
          setSuccessedit(false);
          setSuccessMessage("");
        }, 3000);
      } else {
        console.error("Error updating bonus:", data);
        alert("حدث خطأ أثناء التعديل");
      }
    } catch (error) {
      console.error("Error updating bonus:", error);
      alert("حدث خطأ في الاتصال بالسيرفر");
    }
  };

  /*نموذج تعديل السلفة*/
  const [advanceForm, setAdvanceForm] = useState({
    total_amount: "",
    monthly_amount: "",
    months: "",
    paid_months: "",
    reason: "",
    start_month: "",
    end_month: "",
    status: "active"
  });

  /*نموذج تعديل الخصم*/
  const [discountForm, setDiscountForm] = useState({
    amount: "",
    reason: "",
    start_month: "",
    end_month: ""
  });

  /*نموذج تعديل المكافأة*/
  const [bonusForm, setBonusForm] = useState({
    amount: "",
    reason: "",
    start_month: "",
    end_month: ""
  });

  /*تعبئة النماذج عند التحديد*/
  useEffect(() => {
    if (selectedItem) {
      if (activeTable === "advance") {
        setAdvanceForm({
          total_amount: selectedItem.total_amount || "",
          monthly_amount: selectedItem.monthly_amount || "",
          months: selectedItem.months || "",
          paid_months: selectedItem.paid_months || "",
          reason: selectedItem.reason || "",
          start_month: selectedItem.start_month || "",
          end_month: selectedItem.end_month || "",
          status: selectedItem.status || "active"
        });
      } else if (activeTable === "discount") {
        setDiscountForm({
          amount: selectedItem.amount || "",
          reason: selectedItem.reason || "",
          start_month: selectedItem.start_month || "",
          end_month: selectedItem.end_month || ""
        });
      } else if (activeTable === "addition") {
        setBonusForm({
          amount: selectedItem.amount || "",
          reason: selectedItem.reason || "",
          start_month: selectedItem.start_month || "",
          end_month: selectedItem.end_month || ""
        });
      }
    }
  }, [selectedItem, activeTable]);

  /*معالجة تغيير النماذج*/
  const handleAdvanceChange = (e) => {
    setAdvanceForm({
      ...advanceForm,
      [e.target.name]: e.target.value
    });
  };

  const handleDiscountChange = (e) => {
    setDiscountForm({
      ...discountForm,
      [e.target.name]: e.target.value
    });
  };

  const handleBonusChange = (e) => {
    setBonusForm({
      ...bonusForm,
      [e.target.name]: e.target.value
    });
  };

  /*معالجة إرسال النماذج*/
  const submitAdvanceEdit = (e) => {
    e.preventDefault();
    handleAdvanceSubmit(advanceForm);
  };

  const submitDiscountEdit = (e) => {
    e.preventDefault();
    handleDiscountSubmit(discountForm);
  };

  const submitBonusEdit = (e) => {
    e.preventDefault();
    handleBonusSubmit(bonusForm);
  };

  /*أعمدة وأحداث السلفة*/
  const columnsadv = [
    { label: "#", key: "index" },
    { label: "اسم الموظف", key: "name" },
    { label: " اجمالي المبلغ", key: "total_amount" },
    { label: "الدفعة الشهرية", key: "monthly_amount" },
    { label: "عدد الشهور", key: "months" },
    { label: "المبلغ المدفوع", key: "paid_months" },
    { label: "المبلغ المتبقي", key: "remaining_amount" },
    { label: "الحالة", key: "status" },
    { label: "السبب", key: "reason" },
    { label: "تاريخ البداية", key: "start_month" },
    { label: "تاريخ النهاية", key: "end_month" },
    { label: "تاريخ الاضافة", key: "created_at" },
  ];
  
  const actionsadv = [
    (row) => (
      <span onClick={() => handleEdit(row)}>
        <EdittIcon style={{ cursor: "pointer" }} />
      </span>
    ),
    (row) => (
      <span onClick={() => handleDeleteClick(row)}>
        <DeleteIcon style={{ cursor: "pointer", color: "red" }} />
      </span>
    ),
  ];

  /*أعمدة وأحداث الخصم*/
  const columnsdis = [
    { label: "#", key: "index" },
    { label: "اسم الموظف", key: "name" },
    { label: "المبلغ المخصوم", key: "amount" },
    { label: "السبب", key: "reason" },
    { label: "تاريخ البداية", key: "start_month" },
    { label: "تاريخ النهاية", key: "end_month" },
    { label: "تاريخ الاضافة", key: "created_at" },
  ];
  
  const actionsdis = [
    (row) => (
      <span onClick={() => handleEdit(row)}>
        <EdittIcon style={{ cursor: "pointer" }} />
      </span>
    ),
    (row) => (
      <span onClick={() => handleDeleteClick(row)}>
        <DeleteIcon style={{ cursor: "pointer", color: "red" }} />
      </span>
    ),
  ];

  /*أعمدة وأحداث المكافأة*/
  const columnsadd = [
    { label: "#", key: "index" },
    { label: "اسم الموظف", key: "name" },
    { label: "المبلغ المضاف", key: "amount" },
    { label: "السبب", key: "reason" },
    { label: "تاريخ البداية", key: "start_month" },
    { label: "تاريخ النهاية", key: "end_month" },
    { label: "تاريخ الاضافة", key: "created_at" },
  ];
  
  const actionsadd = [
    (row) => (
      <span onClick={() => handleEdit(row)}>
        <EdittIcon style={{ cursor: "pointer" }} />
      </span>
    ),
    (row) => (
      <span onClick={() => handleDeleteClick(row)}>
        <DeleteIcon style={{ cursor: "pointer", color: "red" }} />
      </span>
    ),
  ];

  /*التحويل بين الكارد والجدول*/
  const handleToggleView = () => {
    setViewMode(viewMode === "table" ? "card" : "table");
  };

  /*دوال الأحداث للكارد*/
  const handleCardEdit = (data) => {
    handleEdit(data);
  };

  const handleCardDelete = (data) => {
    handleDeleteClick(data);
  };

  return (
    <div className="homep">
      <SideBarHR />
      <NavNotification />
      <Operations
        title="قائمة الخصومات والاضافات"
        icon={<RecordIcon />}
        actions={
          <>
            <button
              onClick={() => {
                setActiveTable("addition");
              }}
              className="buttonglobal orange"
            >
              مكافأة
            </button>

            <button
              onClick={() => {
                setActiveTable("discount");
              }}
              className="buttonglobal redc"
            >
              خصم
            </button>

            <button
              onClick={() => {
                setActiveTable("advance");
              }}
              className="buttonglobal yellow"
            >
              سلفة
            </button>
            <button
              onClick={() => setOpen(true)}
              className="buttonglobal bluebutton"
            >
              إضافة جديد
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
                <label>من تاريخ</label>
                <input 
                  type="date" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="filter">
                <label>الى تاريخ</label>
                <input 
                  type="date" 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            <div className="SC">
              <button
                className="operabut"
                style={{ backgroundColor: "#62b7e5" }}
                onClick={resetFilter}
              >
                <ClearIcon />
              </button>
            </div>
          </div>
        }
      />
      
      <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="اضافة خصم او مكافأة او سلفة جديدة"
        icon={<Add />}
      >
        <div className="divider"></div>
        <div className="choose borderdiv">
          <p>نوع العملية</p>
          <div className="check">
            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="discounter"
                checked={userType === "discount"}
                onChange={() => setUserType("discount")}
              />
              <span className="circle"></span>
              خصم
            </label>

            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="bonuser"
                checked={userType === "bonus"}
                onChange={() => setUserType("bonus")}
              />
              <span className="circle"></span>
              مكافأة
            </label>

            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="advanceer"
                checked={userType === "advance"}
                onChange={() => setUserType("advance")}
              />
              <span className="circle"></span>
              سلفة
            </label>
          </div>
        </div>
        {userType === "discount" && <Discount />}
        {userType === "bonus" && <Addition />}
        {userType === "advance" && <Advance />}
      </MainModal>

      {/* Loading State */}
      {loading && (
        <div style={{ textAlign: "center", padding: "20px" }}>
          جاري تحميل البيانات...
        </div>
      )}

      {/* ================== TABLE VIEW ================== */}
      {!loading && viewMode === "table" && activeTable === "addition" && (
        <TableView
          tableId="table-to-print"
          columns={columnsadd}
          data={filteredItems.slice((page - 1) * limit, page * limit)}
          page={page}
          total={filteredItems.length}
          limit={limit}
          onPageChange={setPage}
          actions={actionsadd}
        />
      )}

      {!loading && viewMode === "table" && activeTable === "advance" && (
        <TableView
          tableId="table-to-print"
          columns={columnsadv}
          data={filteredItems.slice((page - 1) * limit, page * limit)}
          page={page}
          total={filteredItems.length}
          limit={limit}
          onPageChange={setPage}
          actions={actionsadv}
        />
      )}

      {!loading && viewMode === "table" && activeTable === "discount" && (
        <TableView
          tableId="table-to-print"
          columns={columnsdis}
          data={filteredItems.slice((page - 1) * limit, page * limit)}
          page={page}
          total={filteredItems.length}
          limit={limit}
          onPageChange={setPage}
          actions={actionsdis}
        />
      )}

      {/* ================== CARD VIEW ================== */}
      {!loading && viewMode === "card" && (
        <div className="Gside gridrow">
          {filteredItems.map((item) => (
            <MonyCard 
              key={item.id} 
              data={item} 
              type={activeTable}
              onEdit={() => handleCardEdit(item)}
              onDelete={() => handleCardDelete(item)}
            />
          ))}
        </div>
      )}

      {/* تعديل السلفة */}
      <MainModal
        isOpen={openadv}
        onClose={() => {
          setOpenadv(false);
          setSelectedItem(null);
        }}
        title="تعديل سلفة الموظف"
        icon={<Add />}
      >
        <div style={{ padding: "20px" }}>
          <p style={{ marginBottom: "20px", fontSize: "16px", color: "#333" }}>
            تعديل سلفة للموظف: <strong>{selectedItem?.name}</strong>
          </p>
          
          <form onSubmit={submitAdvanceEdit}>
            <div className="form-group" style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>
                إجمالي المبلغ
              </label>
              <input
                type="number"
                name="total_amount"
                value={advanceForm.total_amount}
                onChange={handleAdvanceChange}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px"
                }}
                required
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>
                الدفعة الشهرية
              </label>
              <input
                type="number"
                name="monthly_amount"
                value={advanceForm.monthly_amount}
                onChange={handleAdvanceChange}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px"
                }}
                required
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>
                عدد الشهور
              </label>
              <input
                type="number"
                name="months"
                value={advanceForm.months}
                onChange={handleAdvanceChange}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px"
                }}
                required
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>
                السبب
              </label>
              <input
                type="text"
                name="reason"
                value={advanceForm.reason}
                onChange={handleAdvanceChange}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px"
                }}
                required
              />
            </div>
            
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button 
                type="submit"
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#4caf50",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  flex: 1
                }}
              >
                حفظ التعديلات
              </button>
              
              <button 
                type="button"
                onClick={() => setOpenadv(false)}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#f44336",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  flex: 1
                }}
              >
                إلغاء
              </button>
            </div>
          </form>
        </div>
      </MainModal>

      {/* تعديل الخصم */}
      <MainModal
        isOpen={opendis}
        onClose={() => {
          setOpendis(false);
          setSelectedItem(null);
        }}
        title="تعديل خصم الموظف"
        icon={<Add />}
      >
        <div style={{ padding: "20px" }}>
          <p style={{ marginBottom: "20px", fontSize: "16px", color: "#333" }}>
            تعديل خصم للموظف: <strong>{selectedItem?.name}</strong>
          </p>
          
          <form onSubmit={submitDiscountEdit}>
            <div className="form-group" style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>
                المبلغ المخصوم
              </label>
              <input
                type="number"
                name="amount"
                value={discountForm.amount}
                onChange={handleDiscountChange}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px"
                }}
                required
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>
                السبب
              </label>
              <input
                type="text"
                name="reason"
                value={discountForm.reason}
                onChange={handleDiscountChange}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px"
                }}
                required
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>
                تاريخ البداية
              </label>
              <input
                type="date"
                name="start_month"
                value={discountForm.start_month}
                onChange={handleDiscountChange}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px"
                }}
                required
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>
                تاريخ النهاية
              </label>
              <input
                type="date"
                name="end_month"
                value={discountForm.end_month}
                onChange={handleDiscountChange}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px"
                }}
                required
              />
            </div>
            
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button 
                type="submit"
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#4caf50",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  flex: 1
                }}
              >
                حفظ التعديلات
              </button>
              
              <button 
                type="button"
                onClick={() => setOpendis(false)}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#f44336",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  flex: 1
                }}
              >
                إلغاء
              </button>
            </div>
          </form>
        </div>
      </MainModal>

      {/* تعديل المكافأة */}
      <MainModal
        isOpen={openadd}
        onClose={() => {
          setOpenadd(false);
          setSelectedItem(null);
        }}
        title="تعديل مكافأة الموظف"
        icon={<Add />}
      >
        <div style={{ padding: "20px" }}>
          <p style={{ marginBottom: "20px", fontSize: "16px", color: "#333" }}>
            تعديل مكافأة للموظف: <strong>{selectedItem?.name}</strong>
          </p>
          
          <form onSubmit={submitBonusEdit}>
            <div className="form-group" style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>
                المبلغ المضاف
              </label>
              <input
                type="number"
                name="amount"
                value={bonusForm.amount}
                onChange={handleBonusChange}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px"
                }}
                required
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>
                السبب
              </label>
              <input
                type="text"
                name="reason"
                value={bonusForm.reason}
                onChange={handleBonusChange}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px"
                }}
                required
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>
                تاريخ البداية
              </label>
              <input
                type="date"
                name="start_month"
                value={bonusForm.start_month}
                onChange={handleBonusChange}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px"
                }}
                required
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>
                تاريخ النهاية
              </label>
              <input
                type="date"
                name="end_month"
                value={bonusForm.end_month}
                onChange={handleBonusChange}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px"
                }}
                required
              />
            </div>
            
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button 
                type="submit"
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#4caf50",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  flex: 1
                }}
              >
                حفظ التعديلات
              </button>
              
              <button 
                type="button"
                onClick={() => setOpenadd(false)}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#f44336",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  flex: 1
                }}
              >
                إلغاء
              </button>
            </div>
          </form>
        </div>
      </MainModal>

      {/* رسالة النجاح */}
      {successedit && (
        <SuccessEdite 
          message={successMessage}
          onClose={() => {
            setSuccessedit(false);
            setSuccessMessage("");
          }}
        />
      )}

      {/* نافذة الحذف */}
      {openDelete && (
        <Delete
          isOpen={openDelete}
          onClose={() => setOpenDelete(false)}
          onConfirm={handleDelete}
          title="تأكيد الحذف"
          message={`هل أنت متأكد من حذف ${selectedType === "advance" ? "السلفة" : selectedType === "discount" ? "الخصم" : "المكافأة"} للموظف ${selectedItem?.name}؟`}
        />
      )}
    </div>
  );
};

export default DeductionsAdditionsHR;