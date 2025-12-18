// import SideBarHR from "../components/SideBarHR";
// import NavNotification from "./../../components/NavNotification";
// import Operations from "./../../components/Operations";
// import {
//   RecordIcon,
//   ClearIcon,
//   EyeeIcon,
//   EdittIcon,
//   DeleteIcon,
//   StoreIcon,
//   Add,
// } from "../../components/icons/icons";
// import TableView from "./../../components/Subcomponents/TableView";
// import { useState } from "react";
// import Targetnumbers from "./../../components/Targetnumbers";
// import MainModal from "./../../components/MainModelP";

// const SalaryPaymentsHR = () => {
//   const [open, setOpen] = useState(false);

//   /*الجدول*/

//   const [page, setPage] = useState(1);
//   const limit = 10;
//   const [filteredItems, setFilteredItems] = useState([]);

//   const columns = [
//     { label: "#", key: "index" },
//     { label: "اسم الموظف", key: "name" },
//     { label: "المرتب", key: "salary" },
//   ];
//   const actions = [
//     (row) => (
//       <span>
//         <button
//           onClick={() => setOpen(true)}
//           className="buttonglobal bluebutton"
//         >
//           صرف مرتب
//           <EdittIcon style={{ cursor: "pointer", color: "red" }} />
//         </button>
//       </span>
//     ),
//   ];
//   const targetData = [
//     {
//       icon: StoreIcon,
//       title: "اجمالي المستحقات",
//       number: 45582,
//       change: 12.5,
//       isIncrease: true,
//     },
//     {
//       icon: StoreIcon,
//       title: "اجمالي الخصومات",
//       number: 12345,
//       change: 5.2,
//       isIncrease: false,
//     },
//     {
//       icon: StoreIcon,
//       title: "اجمالي الاضافات",
//       number: 67890,
//       change: 8.7,
//       isIncrease: true,
//     },
//   ];
//   return (
//     <div className="homep">
//       <SideBarHR />
//       <NavNotification />
//       <Targetnumbers targets={targetData} />

//       <Operations
//         title="صرف المرتبات"
//         icon={<RecordIcon />}
//         // tableData={filteredUsers}
//         // columns={columns}
//         actions={<></>}
//         filters={
//           <div className="bodyoperation">
//             <div className="filters">
//               <div className="filter">
//                 <label> اسم المزظف</label>
//                 <input type="text" />
//               </div>
//             </div>

//             <div className="SC">
//               <button
//                 className="operabut"
//                 style={{ backgroundColor: "#62b7e5" }}
//               >
//                 <ClearIcon />
//               </button>
//             </div>
//           </div>
//         }
//       />
//       <TableView
//         tableId="table-to-print"
//         columns={columns}
//         data={filteredItems.slice((page - 1) * limit, page * limit)}
//         page={page}
//         total={filteredItems.length}
//         limit={limit}
//         onPageChange={(p) => setPage(p)}
//         actions={actions}
//       />
//       <MainModal
//         isOpen={open}
//         onClose={() => setOpen(false)}
//         title="صرف المرتبات"
//         icon={<Add />}
//       >
//         <div>
//           <form className="flexrow">

//             <div className="flexcol full">
//               <label>ادخل الشهر</label>
//             <input type="date" />
//             </div>
//           </form>
//           <button className="buttonglobal bluebutton">إضافة</button>
//         </div>
//       </MainModal>
//     </div>
//   );
// };

// export default SalaryPaymentsHR;

import { useState, useEffect } from "react";
import SideBarHR from "../components/SideBarHR";
import NavNotification from "./../../components/NavNotification";
import Operations from "./../../components/Operations";
import {
  RecordIcon,
  ClearIcon,
  EdittIcon,
  Add,
} from "../../components/icons/icons";
import TableView from "./../../components/Subcomponents/TableView";
import MainModal from "./../../components/MainModelP";
import SuccessEdite from "./../../components/Subcomponents/SuccessEdite";
import Discount from "./../components/Discount";

const SalaryPaymentsHR = () => {
  const [open, setOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [loading, setLoading] = useState(false);

  /*حالات المرتبات*/
  const [salaryData, setSalaryData] = useState(null);
  const [generatedSalaryId, setGeneratedSalaryId] = useState(null);
  const [successedit, setSuccessedit] = useState(false);
  const [month, setMonth] = useState("");

  /*الجدول*/
  const [page, setPage] = useState(1);
  const limit = 10;

  // التوكن
  const token = localStorage.getItem("token");

  /*جلب بيانات الموظفين*/
  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/employee/index",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      const data = await response.json();
      if (data.data) {
        const formattedData = data.data.map((item, index) => ({
          ...item,
          index: index + 1,
          name: item.name || "غير معروف",
          salary: `${item.salary} ج.م`,
        }));
        setEmployees(formattedData);
        setFilteredItems(formattedData);
      }
    } catch (error) {
      console.error("Error fetching employees:", error);
    } finally {
      setLoading(false);
    }
  };

  /*فلترة حسب الاسم*/
  useEffect(() => {
    if (searchName.trim() === "") {
      setFilteredItems(employees);
    } else {
      const filtered = employees.filter(
        (employee) =>
          employee.name &&
          employee.name.toLowerCase().includes(searchName.toLowerCase())
      );
      setFilteredItems(filtered);
    }
    setPage(1);
  }, [searchName, employees]);

  /*إعادة تعيين الفلتر*/
  const resetFilter = () => {
    setSearchName("");
  };

  /*فتح المودال مع تحديد الموظف*/
  const handleOpenModal = (employee) => {
    setSelectedEmployee(employee);
    setOpen(true);
    setSalaryData(null);
    setGeneratedSalaryId(null);
    setMonth("");
  };

  /*جلب تفاصيل المرتب*/
  const handleGenerateSalary = async () => {
    if (!selectedEmployee || !month) {
      alert("يرجى اختيار الموظف وإدخال الشهر");
      return;
    }

    const formattedMonth = month.substring(0, 7); // للحصول على YYYY-MM

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/hr/generate",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            employee_id: selectedEmployee.id,
            month: formattedMonth,
          }),
        }
      );

      const data = await response.json();
      if (response.ok) {
        setSalaryData({
          ...data,
          employee_name: selectedEmployee.name,
        });
        setGeneratedSalaryId(data.id);
      } else {
        console.error("Error generating salary:", data);
        alert("تم دفع مرتب هذا الشهر مسبقا");
      }
    } catch (error) {
      console.error("Error generating salary:", error);
      alert("حدث خطأ في الاتصال بالسيرفر");
    }
  };

  /*تأكيد صرف المرتب*/
  const handleConfirmSalary = async () => {
    if (!generatedSalaryId) {
      alert("لم يتم توليد المرتب بعد");
      return;
    }

    try {
      const response = await fetch(
        `https://backendthree.mansourpack.com/api/hr/pay/${generatedSalaryId}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setSuccessedit(true);
        setTimeout(() => {
          setSuccessedit(false);
        }, 3000);
        setOpen(false);
        fetchEmployees(); // إعادة تحميل البيانات
      } else {
        console.error("Error confirming salary:", data);
        alert("تم دفع مرتب هذا الشهر مسبقا");
      }
    } catch (error) {
      console.error("Error confirming salary:", error);
      alert("حدث خطأ في الاتصال بالسيرفر");
    }
  };

  /*جلب البيانات عند تحميل الصفحة*/
  useEffect(() => {
    fetchEmployees();
  }, []);

  const columns = [
    { label: "#", key: "index" },
    { label: "اسم الموظف", key: "name" },
    { label: "المرتب", key: "salary" },
  ];

  const actions = [
    (row) => (
      <span
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <button
          onClick={() => handleOpenModal(row)}
          className="buttonglobal bluebutton"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          صرف مرتب
        </button>
      </span>
    ),
  ];
const isMobile = window.innerWidth <= 768;

  return (
    <div className="homep">
      <SideBarHR />
      <NavNotification />

      <Operations
        title="صرف المرتبات"
        icon={<RecordIcon />}
        actions={<></>}
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label>اسم الموظف</label>
                <input
                  type="text"
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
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

      {/* حالة التحميل */}
      {loading && (
        <div style={{ textAlign: "center", padding: "20px" }}>
          جاري تحميل البيانات...
        </div>
      )}

      {/* الجدول */}
      {!loading && (
        <TableView
          tableId="table-to-print"
          columns={columns}
          data={filteredItems.slice((page - 1) * limit, page * limit)}
          page={page}
          total={filteredItems.length}
          limit={limit}
          onPageChange={(p) => setPage(p)}
          actions={actions}
        />
      )}

      {/* مودال صرف المرتبات */}
      <MainModal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setSelectedEmployee(null);
          setSalaryData(null);
          setGeneratedSalaryId(null);
          setMonth("");
        }}
        title="صرف المرتبات"
        icon={<Add />}
      >
        {!salaryData ? (
          /* المرحلة الأولى: إدخال الشهر */
          <div>
            <div style={{ marginBottom: "20px" }}>
              <p
                style={{
                  fontSize: "16px",
                  color: "#333",
                  marginBottom: "10px",
                }}
              >
                الموظف: <strong>{selectedEmployee?.name}</strong>
              </p>
              <p
                style={{
                  fontSize: "14px",
                  color: "#666",
                  marginBottom: "20px",
                }}
              >
                الراتب الأساسي: <strong>{selectedEmployee?.salary}</strong>
              </p>
            </div>

            <form className="flexrow">
              <div className="flexcol full">
                <label>ادخل الشهر</label>
                <input
                  type="month"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                  }}
                />
              </div>
            </form>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <button
                className="buttonglobal bluebutton"
                onClick={handleGenerateSalary}
                style={{ marginTop: "20px" }}
              >
                توليد المرتب
              </button>
            </div>
          </div>
        ) : (
          /* المرحلة الثانية: عرض تفاصيل المرتب */
          <div>
            <div
              style={{
                marginBottom: "20px",
                width: "100%",
                display: "flex",
                alignItems: "center",
                flexDirection: "column",
              }}
            >
              <h4 style={{ color: "#333", marginBottom: "15px" }}>
                تفاصيل المرتب
              </h4>
              
<div
  style={{
    backgroundColor: "#f8f9fa",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "15px",
    width: isMobile ? "100%" : "50%",
  }}
>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                  }}
                >
                  <span style={{ color: "#666" }}>اسم الموظف:</span>
                  <strong style={{ color: "#333" }}>
                    {salaryData.employee_name}
                  </strong>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                  }}
                >
                  <span style={{ color: "#666" }}>الشهر:</span>
                  <strong style={{ color: "#333" }}>{salaryData.month}</strong>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                  }}
                >
                  <span style={{ color: "#666" }}>الراتب الأساسي:</span>
                  <strong style={{ color: "#333" }}>
                    {salaryData.base_salary} ج.م
                  </strong>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                  }}
                >
                  <span style={{ color: "#666" }}>إجمالي المكافآت:</span>
                  <strong style={{ color: "#4caf50" }}>
                    {salaryData.total_bonuses} ج.م
                  </strong>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                  }}
                >
                  <span style={{ color: "#666" }}>إجمالي الخصومات:</span>
                  <strong style={{ color: "#f44336" }}>
                    {salaryData.total_deductions} ج.م
                  </strong>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                  }}
                >
                  <span style={{ color: "#666" }}>خصم السلف:</span>
                  <strong style={{ color: "#f44336" }}>
                    {salaryData.advance_deduction} ج.م
                  </strong>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                    paddingTop: "10px",
                    borderTop: "1px solid #ddd",
                  }}
                >
                  <span style={{ color: "#333", fontWeight: "bold" }}>
                    صافي الراتب:
                  </span>
                  <strong
                    style={{
                      color: salaryData.net_salary >= 0 ? "#4caf50" : "#f44336",
                      fontSize: "18px",
                    }}
                  >
                    {salaryData.net_salary} ج.م
                  </strong>
                </div>

                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <span style={{ color: "#666" }}>الحالة:</span>
                  <strong
                    style={{
                      color:
                        salaryData.status === "open" ? "#ff9800" : "#4caf50",
                      fontWeight: "bold",
                    }}
                  >
                    {salaryData.status === "open" ? "مفتوح" : "مدفوع"}
                  </strong>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                className="buttonglobal"
                onClick={() => {
                  setSalaryData(null);
                  setGeneratedSalaryId(null);
                }}
                style={{
                  flex: 1,
                  backgroundColor: "#f0f0f0",
                  color: "#333",
                  border: "1px solid #ddd",
                }}
              >
                رجوع
              </button>

              <button
                className="buttonglobal bluebutton"
                onClick={handleConfirmSalary}
                style={{ flex: 1 }}
              >
                تأكيد المرتب
              </button>
            </div>
          </div>
        )}
      </MainModal>

      {/* رسالة النجاح */}
      {successedit && <SuccessEdite message="تم صرف المرتب بنجاح" />}
    </div>
  );
};

export default SalaryPaymentsHR;
