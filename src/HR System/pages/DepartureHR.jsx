// import SideBarHR from "../components/SideBarHR";
// import NavNotification from "./../../components/NavNotification";
// import Operations from "./../../components/Operations";
// import {
//   RecordIcon,
//   ClearIcon,
//   EyeeIcon,
//   EdittIcon,
//   DeleteIcon,
// } from "../../components/icons/icons";
// import TableView from "./../../components/Subcomponents/TableView";
// import { useState } from "react";
// import { Add } from "./../../components/icons/icons";
// import MainModal from "./../../components/MainModelP";

// const DepartureHR = () => {
//   /*الجدول*/
//   const [page, setPage] = useState(1);
//   const limit = 10;
//   const [filteredItems, setFilteredItems] = useState([]);

//   const columns = [
//     { label: "#", key: "index" },
//     { label: "اسم الموظف", key: "name" },
//     { label: "التاريخ", key: "stock" },
//     { label: "وقت الحضور", key: "unit_name" },
//     { label: "وقت الانصراف", key: "department_name" },
//     { label: "اجمالي دقايق العممل", key: "available_weight" },
//     { label: "عدد دقائق التأخير", key: "min_stock" },
//     { label: "الحالة", key: "created_at" },
//   ];

//   return (
//     <div className="homep">
//       <SideBarHR />
//       <NavNotification />
//       <Operations
//         title="سجل الحضور والانصراف"
//         icon={<RecordIcon />}
//         // tableData={filteredUsers}
//         // columns={columns}
//         actions={
//           <>
//             <button className="buttonglobal bluebutton">إضافة حضور موظف</button>
//           </>
//         }
//         filters={
//           <div className="bodyoperation">
//             <div className="filters">
//               <div className="filter">
//                 <label> الموظف</label>
//                 <input type="date" />
//               </div>
//               <div className="filter">
//                 <label> تاريخ</label>
//                 <input type="date" />
//               </div>
//               <div className="filter">
//                 <label>حالة</label>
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
//       />

//       <MainModal
//         isOpen={open}
//         onClose={() => {
//           setOpen(false);
//         }}
//         title="حضور موظف"
//         icon={<Add />}
//       >

//       </MainModal>
//     </div>
//   );
// };

// export default DepartureHR;

// import SideBarHR from "../components/SideBarHR";
// import NavNotification from "./../../components/NavNotification";
// import Operations from "./../../components/Operations";
// import {
//   RecordIcon,
//   ClearIcon,
// } from "../../components/icons/icons";
// import TableView from "./../../components/Subcomponents/TableView";
// import { useState, useEffect, useCallback } from "react";
// import { Add } from "./../../components/icons/icons";
// import MainModal from "./../../components/MainModelP";

// const DepartureHR = () => {
//   const API_URL = "https://backendthree.mansourpack.com/api";
//   const [page, setPage] = useState(1);
//   const limit = 10;
//   const [filteredItems, setFilteredItems] = useState([]);
//   const [originalData, setOriginalData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [open, setOpen] = useState(false);
//   const [scanResult, setScanResult] = useState("");

//   // States for filters
//   const [employeeFilter, setEmployeeFilter] = useState("");
//   const [dateFilter, setDateFilter] = useState("");
//   const [statusFilter, setStatusFilter] = useState("");

//   // Columns for table
//   const columns = [
//     { label: "#", key: "index" },
//     { label: "اسم الموظف", key: "employee" },
//     { label: "التاريخ", key: "date" },
//     { label: "وقت الحضور", key: "check_in" },
//     { label: "وقت الانصراف", key: "check_out" },
//     { label: "اجمالي دقائق العمل", key: "worked_minutes" },
//     { label: "عدد دقائق التأخير", key: "late_minutes" },
//     { label: "الحالة", key: "status" },
//   ];

//   // Function to apply filters
//   const applyFilters = useCallback(() => {
//     if (originalData.length === 0) return;

//     let filtered = [...originalData];

//     if (employeeFilter) {
//       filtered = filtered.filter(item =>
//         item.employee && item.employee.toLowerCase().includes(employeeFilter.toLowerCase())
//       );
//     }

//     if (dateFilter) {
//       filtered = filtered.filter(item =>
//         item.date === dateFilter
//       );
//     }

//     if (statusFilter) {
//       if (statusFilter === "late") {
//         filtered = filtered.filter(item => item.is_late);
//       } else if (statusFilter === "on_time") {
//         filtered = filtered.filter(item => !item.is_late);
//       }
//     }

//     setFilteredItems(filtered);
//     setPage(1);
//   }, [originalData, employeeFilter, dateFilter, statusFilter]);

//   // Apply filters automatically when filter values change
//   useEffect(() => {
//     applyFilters();
//   }, [applyFilters]);

//   // Fetch attendance data
//   const fetchAttendanceData = async () => {
//     try {
//       setLoading(true);
//       const token = localStorage.getItem("token") || sessionStorage.getItem("token");

//       const response = await fetch(`${API_URL}/hr/AttendanceReportController`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       const data = await response.json();

//       if (data.status) {
//         const formattedData = data.data.map((item, index) => ({
//           index: index + 1,
//           employee: item.employee,
//           date: item.date,
//           check_in: item.check_in || "-",
//           check_out: item.check_out || "-",
//           worked_minutes: item.worked_minutes || "-",
//           late_minutes: item.late_minutes || "-",
//           status: item.status === "late" ? "متأخر" : "في الوقت",
//           is_late: item.is_late
//         }));

//         setOriginalData(formattedData);
//         setFilteredItems(formattedData);
//       }
//     } catch (error) {
//       console.error("Error fetching attendance data:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Reset filters
//   const handleReset = () => {
//     setEmployeeFilter("");
//     setDateFilter("");
//     setStatusFilter("");
//     setFilteredItems(originalData);
//     setPage(1);
//   };

//   // Handle QR code scanning from camera
//   const handleCameraScan = () => {
//     // إنشاء عنصر input من نوع file مخفي
//     const fileInput = document.createElement('input');
//     fileInput.type = 'file';
//     fileInput.accept = 'image/*';
//     fileInput.capture = 'environment'; // يستخدم الكاميرا الخلفية على الموبايل

//     fileInput.onchange = (e) => {
//       const file = e.target.files[0];
//       if (file) {
//         // في التطبيق الحقيقي، هنا ستستخدم مكتبة لقراءة QR من الصورة
//         // مثل jsQR أو html5-qrcode
//         // ولكن هنا سنكتفي بطلب إدخال الرمز يدوياً
//         const qrCode = prompt("تم فتح الكاميرا، الرجاء إدخال رمز QR يدوياً:");
//         if (qrCode) {
//           setScanResult(qrCode);
//         }
//       }
//     };

//     fileInput.click();
//   };

//   // Submit scanned QR code
//   const submitQRCode = async () => {
//     if (!scanResult.trim()) {
//       alert("الرجاء إدخال رمز QR");
//       return;
//     }

//     try {
//       setLoading(true);
//       const token = localStorage.getItem("token") || sessionStorage.getItem("token");

//       const response = await fetch(`${API_URL}/hr/scan`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify({ qr_token: scanResult })
//       });

//       const data = await response.json();

//       if (data.status) {
//         alert("تم تسجيل الحضور بنجاح");
//         fetchAttendanceData(); // Refresh data
//         setOpen(false);
//         setScanResult("");
//       } else {
//         alert(data.message || "فشل في تسجيل الحضور");
//       }
//     } catch (error) {
//       console.error("Error submitting QR code:", error);
//       alert("حدث خطأ في تسجيل الحضور");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Close modal
//   const closeModal = () => {
//     setOpen(false);
//     setScanResult("");
//   };

//   // Fetch data on component mount
//   useEffect(() => {
//     fetchAttendanceData();
//   }, []);

//   return (
//     <div className="homep">
//       <SideBarHR />
//       <NavNotification />

//       <Operations
//         title="سجل الحضور والانصراف"
//         icon={<RecordIcon />}
//         actions={
//           <>
//             <button
//               className="buttonglobal bluebutton"
//               onClick={() => setOpen(true)}
//               disabled={loading}
//             >
//               إضافة حضور موظف
//             </button>
//           </>
//         }
//         filters={
//           <div className="bodyoperation">
//             <div className="filters">
//               <div className="filter">
//                 <label>اسم الموظف</label>
//                 <input
//                   type="text"
//                   value={employeeFilter}
//                   onChange={(e) => setEmployeeFilter(e.target.value)}
//                   placeholder="بحث باسم الموظف"
//                   disabled={loading}
//                 />
//               </div>
//               <div className="filter">
//                 <label>التاريخ</label>
//                 <input
//                   type="date"
//                   value={dateFilter}
//                   onChange={(e) => setDateFilter(e.target.value)}
//                   disabled={loading}
//                 />
//               </div>
//               <div className="filter">
//                 <label>الحالة</label>
//                 <select
//                   value={statusFilter}
//                   onChange={(e) => setStatusFilter(e.target.value)}
//                   disabled={loading}
//                 >
//                   <option value="">الكل</option>
//                   <option value="late">متأخر</option>
//                   <option value="on_time">في الوقت</option>
//                 </select>
//               </div>
//             </div>

//             <div className="SC">
//               <button
//                 className="operabut"
//                 style={{ backgroundColor: "#62b7e5" }}
//                 onClick={handleReset}
//                 disabled={loading}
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
//       />

//       <MainModal
//         isOpen={open}
//         onClose={closeModal}
//         title="إضافة حضور موظف"
//         icon={<Add />}
//       >
//         <div style={{ padding: "20px", textAlign: "center" }}>
//           <div style={{ marginBottom: "20px" }}>
//             <button
//               className="buttonglobal bluebutton"
//               onClick={handleCameraScan}
//               style={{ marginBottom: "10px", width: "100%" }}
//               disabled={loading}
//             >
//               فتح الكاميرا لمسح QR
//             </button>

//             <button
//               className="buttonglobal greenbutton"
//               onClick={() => {
//                 const qrCode = prompt("الرجاء إدخال رمز QR:");
//                 if (qrCode) {
//                   setScanResult(qrCode);
//                 }
//               }}
//               style={{ width: "100%" }}
//               disabled={loading}
//             >
//               إدخال رمز QR يدوياً
//             </button>
//           </div>

//           <div style={{ marginBottom: "20px" }}>
//             <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
//               رمز QR:
//             </label>
//             <input
//               type="text"
//               value={scanResult}
//               onChange={(e) => setScanResult(e.target.value)}
//               placeholder="أدخل رمز QR هنا"
//               disabled={loading}
//               style={{
//                 width: "100%",
//                 padding: "10px",
//                 border: "1px solid #ddd",
//                 borderRadius: "4px",
//                 fontSize: "16px"
//               }}
//             />
//           </div>

//           <div style={{ display: "flex", gap: "10px" }}>
//             <button
//               className="buttonglobal greenbutton"
//               onClick={submitQRCode}
//               disabled={!scanResult.trim() || loading}
//               style={{ flex: 1 }}
//             >
//               {loading ? "جاري الإرسال..." : "تسجيل الحضور"}
//             </button>

//             <button
//               className="buttonglobal redbutton"
//               onClick={closeModal}
//               disabled={loading}
//               style={{ flex: 1 }}
//             >
//               إلغاء
//             </button>
//           </div>
//         </div>
//       </MainModal>
//     </div>
//   );
// };

// export default DepartureHR;

import SideBarHR from "../components/SideBarHR";
import NavNotification from "./../../components/NavNotification";
import Operations from "./../../components/Operations";
import { RecordIcon, ClearIcon } from "../../components/icons/icons";
import TableView from "./../../components/Subcomponents/TableView";
import { useState, useEffect, useCallback } from "react";
import { Add } from "./../../components/icons/icons";
import MainModal from "./../../components/MainModelP";
import jsQR from "jsqr";
import LiveQRScanner from "../components/LiveQRScanner";

const DepartureHR = () => {
  const API_URL = "https://backendthree.mansourpack.com/api";
  const [page, setPage] = useState(1);
  const limit = 10;
  const [filteredItems, setFilteredItems] = useState([]);
  const [originalData, setOriginalData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [scanResult, setScanResult] = useState("");
  const [showScanner, setShowScanner] = useState(false);

  // States for filters
  const [employeeFilter, setEmployeeFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Columns for table
  const columns = [
    { label: "#", key: "index" },
    { label: "اسم الموظف", key: "employee" },
    { label: "التاريخ", key: "date" },
    { label: "وقت الحضور", key: "check_in" },
    { label: "وقت الانصراف", key: "check_out" },
    { label: "اجمالي دقائق العمل", key: "worked_minutes" },
    { label: "عدد دقائق التأخير", key: "late_minutes" },
    { label: "الحالة", key: "status" },
  ];

  // Function to apply filters
  const applyFilters = useCallback(() => {
    if (originalData.length === 0) return;

    let filtered = [...originalData];

    if (employeeFilter) {
      filtered = filtered.filter(
        (item) =>
          item.employee &&
          item.employee.toLowerCase().includes(employeeFilter.toLowerCase())
      );
    }

    if (dateFilter) {
      filtered = filtered.filter((item) => item.date === dateFilter);
    }

    if (statusFilter) {
      if (statusFilter === "late") {
        filtered = filtered.filter((item) => item.is_late);
      } else if (statusFilter === "on_time") {
        filtered = filtered.filter((item) => !item.is_late);
      }
    }

    setFilteredItems(filtered);
    setPage(1);
  }, [originalData, employeeFilter, dateFilter, statusFilter]);

  // Apply filters automatically when filter values change
  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  // Fetch attendance data
  const fetchAttendanceData = async () => {
    try {
      setLoading(true);
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");

      const response = await fetch(`${API_URL}/hr/AttendanceReportController`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (data.status) {
        const formattedData = data.data.map((item, index) => ({
          index: index + 1,
          employee: item.employee,
          date: item.date,
          check_in: item.check_in || "-",
          check_out: item.check_out || "-",
          worked_minutes: item.worked_minutes || "-",
          late_minutes: item.late_minutes || "-",
          status: item.status === "late" ? "متأخر" : "في الوقت",
          is_late: item.is_late,
        }));

        setOriginalData(formattedData);
        setFilteredItems(formattedData);
      }
    } catch (error) {
      console.error("Error fetching attendance data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Reset filters
  const handleReset = () => {
    setEmployeeFilter("");
    setDateFilter("");
    setStatusFilter("");
    setFilteredItems(originalData);
    setPage(1);
  };

  // Handle QR code scanning from camera
  const handleCameraScan = () => {
    // إنشاء عنصر input من نوع file مخفي
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.capture = "environment"; // يستخدم الكاميرا الخلفية على الموبايل

    fileInput.onchange = async (e) => {
      const file = e.target.files[0];
      if (file) {
        try {
          // قراءة الصورة وتحويلها إلى ImageData
          const imageData = await readImageFile(file);

          // محاولة قراءة QR Code من الصورة
          const qrCode = scanQRCodeFromImage(imageData);

          if (qrCode) {
            setScanResult(qrCode);
            alert(`تم قراءة رمز QR بنجاح: ${qrCode}`);
          } else {
            alert(
              "لم يتم العثور على رمز QR في الصورة. الرجاء المحاولة مرة أخرى أو إدخال الرمز يدوياً."
            );
          }
        } catch (error) {
          console.error("Error reading QR code:", error);
          alert("حدث خطأ في قراءة رمز QR. الرجاء إدخال الرمز يدوياً.");
        }
      }
    };

    fileInput.click();
  };

  // قراءة ملف الصورة وتحويله إلى ImageData
  const readImageFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          // إنشاء canvas لرسم الصورة
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0);

          // الحصول على ImageData
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          resolve(imageData);
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // مسح QR Code من ImageData
  const scanQRCodeFromImage = (imageData) => {
    try {
      // استخدام jsQR لقراءة QR Code
      const qrCode = jsQR(imageData.data, imageData.width, imageData.height);

      if (qrCode) {
        return qrCode.data; // إرجاع النص الموجود في QR Code
      }
      return null;
    } catch (error) {
      console.error("Error scanning QR code:", error);
      return null;
    }
  };

  // Submit scanned QR code
  const submitQRCode = async () => {
    if (!scanResult.trim()) {
      alert("الرجاء إدخال رمز QR");
      return;
    }

    try {
      setLoading(true);
      const token =
        localStorage.getItem("token") || sessionStorage.getItem("token");

      const response = await fetch(`${API_URL}/hr/scan`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ qr_token: scanResult }),
      });

      const data = await response.json();

      if (data.status) {
        alert("تم تسجيل الحضور بنجاح");
        fetchAttendanceData(); // Refresh data
        setOpen(false);
        setScanResult("");
      } else {
        alert(data.message || "فشل في تسجيل الحضور");
      }
    } catch (error) {
      console.error("Error submitting QR code:", error);
      alert("حدث خطأ في تسجيل الحضور");
    } finally {
      setLoading(false);
    }
  };

  // Close modal
  const closeModal = () => {
    setOpen(false);
    setScanResult("");
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchAttendanceData();
  }, []);

  return (
    <div className="homep">
      <SideBarHR />
      <NavNotification />

      <Operations
        title="سجل الحضور والانصراف"
        icon={<RecordIcon />}
        actions={
          <>
            <button
              className="buttonglobal bluebutton"
              onClick={() => setOpen(true)}
              disabled={loading}
            >
              إضافة حضور موظف
            </button>
          </>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label>اسم الموظف</label>
                <input
                  type="text"
                  value={employeeFilter}
                  onChange={(e) => setEmployeeFilter(e.target.value)}
                  placeholder="بحث باسم الموظف"
                  disabled={loading}
                />
              </div>
              <div className="filter">
                <label>التاريخ</label>
                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  disabled={loading}
                />
              </div>
              <div className="filter">
                <label>الحالة</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  disabled={loading}
                >
                  <option value="">الكل</option>
                  <option value="late">متأخر</option>
                  <option value="on_time">في الوقت</option>
                </select>
              </div>
            </div>

            <div className="SC">
              <button
                className="operabut"
                style={{ backgroundColor: "#62b7e5" }}
                onClick={handleReset}
                disabled={loading}
              >
                <ClearIcon />
              </button>
            </div>
          </div>
        }
      />

      <TableView
        tableId="table-to-print"
        columns={columns}
        data={filteredItems.slice((page - 1) * limit, page * limit)}
        page={page}
        total={filteredItems.length}
        limit={limit}
        onPageChange={(p) => setPage(p)}
      />

      <MainModal
        isOpen={open}
        onClose={closeModal}
        title="إضافة حضور موظف"
        icon={<Add />}
      >
        <div style={{ padding: "20px", textAlign: "center" }}>
          <div style={{ marginBottom: "20px" }}>
            <button
              className="buttonglobal bluebutton"
              onClick={() => setShowScanner(true)}
            >
              📷 فتح الكاميرا
            </button>

            <button
              className="buttonglobal greenbutton"
              onClick={() => {
                const qrCode = prompt("الرجاء إدخال رمز QR:");
                if (qrCode) {
                  setScanResult(qrCode);
                }
              }}
              style={{ width: "100%" }}
              disabled={loading}
            >
              إدخال رمز QR يدوياً
            </button>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "bold",
              }}
            >
              رمز QR:
            </label>
            <input
              type="text"
              value={scanResult}
              onChange={(e) => setScanResult(e.target.value)}
              placeholder="سيتم تعبئة هذا الحقل تلقائياً عند مسح QR"
              disabled={loading}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "4px",
                fontSize: "16px",
                backgroundColor: scanResult ? "#f0fff0" : "#fff",
              }}
            />
            <small
              style={{ display: "block", marginTop: "5px", color: "#666" }}
            >
              {scanResult
                ? "✓ تم قراءة رمز QR بنجاح"
                : "انتظر قراءة رمز QR أو أدخله يدوياً"}
            </small>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              className="buttonglobal greenbutton"
              onClick={submitQRCode}
              disabled={!scanResult.trim() || loading}
              style={{ flex: 1 }}
            >
              {loading ? "جاري الإرسال..." : "✅ تسجيل الحضور"}
            </button>

            <button
              className="buttonglobal redbutton"
              onClick={closeModal}
              disabled={loading}
              style={{ flex: 1 }}
            >
              إلغاء
            </button>
          </div>
        </div>
      </MainModal>
      {showScanner && (
        <LiveQRScanner
          onResult={(code) => {
            setScanResult(code);
            setShowScanner(false);
          }}
          onClose={() => setShowScanner(false)}
        />
      )}
    </div>
  );
};

export default DepartureHR;
