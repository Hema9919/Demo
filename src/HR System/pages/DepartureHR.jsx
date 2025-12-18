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
// import jsQR from "jsqr";
// import { BrowserQRCodeReader } from "@zxing/browser";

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

// const handleCameraScan = () => {
//   const fileInput = document.createElement("input");
//   fileInput.type = "file";
//   fileInput.accept = "image/*";
//   fileInput.capture = "environment";

//   fileInput.onchange = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     try {
//       const reader = new BrowserQRCodeReader();

//       // 🔥 قراءة QR مباشرة من الصورة
//       const imageUrl = URL.createObjectURL(file);
//       const result = await reader.decodeFromImageUrl(imageUrl);

//       if (result?.text) {
//         setScanResult(result.text);
//       } else {
//         alert("لم يتم العثور على رمز QR في الصورة");
//       }

//       URL.revokeObjectURL(imageUrl);
//     } catch (err) {
//       console.error(err);
//       alert("لم يتم العثور على رمز QR، حاول تقريب الكاميرا أو تحسين الإضاءة");
//     }
//   };

//   fileInput.click();
// };



//   // Handle QR code scanning from camera by taking a picture
//   // const handleCameraScan = () => {
//   //   // إنشاء عنصر input من نوع file مخفي
//   //   const fileInput = document.createElement('input');
//   //   fileInput.type = 'file';
//   //   fileInput.accept = 'image/*';
//   //   fileInput.capture = 'environment'; // يستخدم الكاميرا الخلفية على الموبايل للتقاط صورة
    
//   //   fileInput.onchange = async (e) => {
//   //     const file = e.target.files[0];
//   //     if (file) {
//   //       try {
//   //         // قراءة الصورة وتحويلها إلى ImageData
//   //         const imageData = await readImageFile(file);
          
//   //         // محاولة قراءة QR Code من الصورة
//   //         const qrCode = scanQRCodeFromImage(imageData);
          
//   //         if (qrCode) {
//   //           setScanResult(qrCode);
//   //           // لا نعرض alert هنا، بل نعرض رسالة في الواجهة
//   //         } else {
//   //           alert("لم يتم العثور على رمز QR في الصورة. الرجاء المحاولة مرة أخرى أو إدخال الرمز يدوياً.");
//   //         }
//   //       } catch (error) {
//   //         console.error("Error reading QR code:", error);
//   //         alert("حدث خطأ في قراءة رمز QR. الرجاء إدخال الرمز يدوياً.");
//   //       }
//   //     }
//   //   };
    
//   //   fileInput.click();
//   // };

//   // قراءة ملف الصورة وتحويله إلى ImageData
//   // const readImageFile = (file) => {
//   //   return new Promise((resolve, reject) => {
//   //     const reader = new FileReader();
//   //     reader.onload = (e) => {
//   //       const img = new Image();
//   //       img.onload = () => {
//   //         // إنشاء canvas لرسم الصورة
//   //         const canvas = document.createElement('canvas');
//   //         canvas.width = img.width;
//   //         canvas.height = img.height;
//   //         const ctx = canvas.getContext('2d');
//   //         ctx.drawImage(img, 0, 0);
          
//   //         // الحصول على ImageData
//   //         const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
//   //         resolve(imageData);
//   //       };
//   //       img.onerror = reject;
//   //       img.src = e.target.result;
//   //     };
//   //     reader.onerror = reject;
//   //     reader.readAsDataURL(file);
//   //   });
//   // };

// const readImageFile = (file) => {
//   return new Promise((resolve, reject) => {
//     const reader = new FileReader();

//     reader.onload = (e) => {
//       const img = new Image();

//       img.onload = () => {
//         const canvas = document.createElement("canvas");
//         const ctx = canvas.getContext("2d");

//         // 🔥 اقتصاص من منتصف الصورة
//         const cropRatio = 0.65; // 65% من الصورة
//         const cropWidth = img.width * cropRatio;
//         const cropHeight = img.height * cropRatio;

//         const startX = (img.width - cropWidth) / 2;
//         const startY = (img.height - cropHeight) / 2;

//         canvas.width = cropWidth;
//         canvas.height = cropHeight;

//         ctx.drawImage(
//           img,
//           startX,
//           startY,
//           cropWidth,
//           cropHeight,
//           0,
//           0,
//           cropWidth,
//           cropHeight
//         );

//         const imageData = ctx.getImageData(
//           0,
//           0,
//           canvas.width,
//           canvas.height
//         );

//         resolve(imageData);
//       };

//       img.onerror = reject;
//       img.src = e.target.result;
//     };

//     reader.onerror = reject;
//     reader.readAsDataURL(file);
//   });
// };



//   // مسح QR Code من ImageData
//   const scanQRCodeFromImage = (imageData) => {
//     try {
//       // استخدام jsQR لقراءة QR Code
//       const qrCode = jsQR(
//         imageData.data,
//         imageData.width,
//         imageData.height
//       );
      
//       if (qrCode) {
//         return qrCode.data; // إرجاع النص الموجود في QR Code
//       }
//       return null;
//     } catch (error) {
//       console.error("Error scanning QR code:", error);
//       return null;
//     }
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
//              التقاط صورة لمسح QR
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
//              إدخال رمز QR يدوياً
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
//               placeholder="سيتم تعبئة هذا الحقل تلقائياً عند مسح QR"
//               disabled={loading}
//               style={{
//                 width: "100%",
//                 padding: "10px",
//                 border: "1px solid #ddd",
//                 borderRadius: "4px",
//                 fontSize: "16px",
//                 backgroundColor: scanResult ? "#f0fff0" : "#fff"
//               }}
//             />
//             <small style={{ display: "block", marginTop: "5px", color: "#666" }}>
//               {scanResult ? "✓ تم قراءة رمز QR بنجاح" : "انتظر قراءة رمز QR أو أدخله يدوياً"}
//             </small>
//           </div>

//           <div style={{ display: "flex", gap: "10px" }}>
//             <button
//               className="buttonglobal greenbutton"
//               onClick={submitQRCode}
//               disabled={!scanResult.trim() || loading}
//               style={{ flex: 1 }}
//             >
//               {loading ? "جاري الإرسال..." : " تسجيل الحضور"}
//             </button>
            
//             <button
//               className="buttonglobal redbutton"
//               onClick={closeModal}
//               disabled={loading}
//               style={{ flex: 1 }}
//             >
//                إلغاء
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
import {
  RecordIcon,
  ClearIcon,
} from "../../components/icons/icons";
import TableView from "./../../components/Subcomponents/TableView";
import { useState, useEffect, useCallback } from "react";
import { Add } from "./../../components/icons/icons";
import MainModal from "./../../components/MainModelP";
import { BrowserQRCodeReader } from "@zxing/browser";

const DepartureHR = () => {
  const API_URL = "https://backendthree.mansourpack.com/api";
  const [page, setPage] = useState(1);
  const limit = 10;
  const [filteredItems, setFilteredItems] = useState([]);
  const [originalData, setOriginalData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [scanResult, setScanResult] = useState("");
  const [scanMessage, setScanMessage] = useState("");
  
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
      filtered = filtered.filter(item => 
        item.employee && item.employee.toLowerCase().includes(employeeFilter.toLowerCase())
      );
    }

    if (dateFilter) {
      filtered = filtered.filter(item => 
        item.date === dateFilter
      );
    }

    if (statusFilter) {
      if (statusFilter === "late") {
        filtered = filtered.filter(item => item.is_late);
      } else if (statusFilter === "on_time") {
        filtered = filtered.filter(item => !item.is_late);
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
      const token = localStorage.getItem("token") || sessionStorage.getItem("token");
      
      const response = await fetch(`${API_URL}/hr/AttendanceReportController`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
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
          is_late: item.is_late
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

  // Handle QR code scanning
  const handleCameraScan = () => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.capture = "environment";

    fileInput.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      try {
        setScanMessage("جاري قراءة رمز QR...");
        setLoading(true);
        
        // تحسين الصورة للقراءة
        const processedImage = await processImageForQR(file);
        
        // استخدام ZXing لقراءة QR
        const reader = new BrowserQRCodeReader();
        const result = await reader.decodeFromImageUrl(processedImage);

        if (result?.text) {
          setScanResult(result.text);
          setScanMessage("✓ تم قراءة رمز QR بنجاح!");
        } else {
          setScanMessage("❌ لم يتم العثور على رمز QR في الصورة");
          alert("لم يتم العثور على رمز QR في الصورة. حاول إعادة التقاط الصورة أو أدخله يدوياً.");
        }
        
        URL.revokeObjectURL(processedImage);
      } catch (err) {
        console.error("QR scan error:", err);
        setScanMessage("❌ خطأ في قراءة رمز QR");
        alert("فشل في قراءة رمز QR. تأكد من وضوح الصورة وحاول مرة أخرى.");
      } finally {
        setLoading(false);
      }
    };

    fileInput.click();
  };

  // معالجة الصورة لتحسين قراءة QR Code
  const processImageForQR = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          
          // تقليل حجم الصورة لتحسين الأداء
          const maxSize = 800;
          let width = img.width;
          let height = img.height;
          
          if (width > maxSize || height > maxSize) {
            if (width > height) {
              height = Math.round((height * maxSize) / width);
              width = maxSize;
            } else {
              width = Math.round((width * maxSize) / height);
              height = maxSize;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          
          // اقتصاص منتصف الصورة (غالبًا يكون QR Code في المنتصف)
          const cropWidth = width * 0.8;
          const cropHeight = height * 0.8;
          const cropX = (width - cropWidth) / 2;
          const cropY = (height - cropHeight) / 2;
          
          // تعبئة الخلفية باللون الأبيض
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, width, height);
          
          // رسم الصورة
          ctx.drawImage(img, 0, 0, width, height);
          
          // تحسين التباين (مهم لقراءة QR Code)
          const imageData = ctx.getImageData(cropX, cropY, cropWidth, cropHeight);
          
          // تطبيق تصفية لتحسين التباين
          for (let i = 0; i < imageData.data.length; i += 4) {
            const r = imageData.data[i];
            const g = imageData.data[i + 1];
            const b = imageData.data[i + 2];
            
            // تحويل إلى تدرجات رمادية وتحسين التباين
            const gray = (r + g + b) / 3;
            const contrast = gray > 128 ? 255 : 0;
            
            imageData.data[i] = contrast;
            imageData.data[i + 1] = contrast;
            imageData.data[i + 2] = contrast;
          }
          
          ctx.putImageData(imageData, cropX, cropY);
          
          // تحويل إلى URL
          const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
          resolve(dataUrl);
        };
        
        img.onerror = reject;
        img.src = e.target.result;
      };
      
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Submit scanned QR code
  const submitQRCode = async () => {
    if (!scanResult.trim()) {
      alert("الرجاء إدخال رمز QR");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token") || sessionStorage.getItem("token");
      
      const response = await fetch(`${API_URL}/hr/scan`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ qr_token: scanResult })
      });
      
      const data = await response.json();
      
      if (data.status) {
        alert("تم تسجيل الحضور بنجاح");
        fetchAttendanceData();
        setOpen(false);
        setScanResult("");
        setScanMessage("");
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
    setScanMessage("");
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
              onClick={handleCameraScan}
              style={{ marginBottom: "10px", width: "100%" }}
              disabled={loading}
            >
              📷 التقاط صورة لمسح QR
            </button>
            
            <button 
              className="buttonglobal greenbutton"
              onClick={() => {
                const qrCode = prompt("الرجاء إدخال رمز QR:");
                if (qrCode) {
                  setScanResult(qrCode);
                  setScanMessage("تم إدخال الرمز يدوياً");
                }
              }}
              style={{ width: "100%" }}
              disabled={loading}
            >
              ⌨️ إدخال رمز QR يدوياً
            </button>
          </div>

          {scanMessage && (
            <div style={{
              marginBottom: "20px",
              padding: "10px",
              backgroundColor: scanMessage.includes("✓") ? "#f0fff0" : 
                              scanMessage.includes("❌") ? "#fff0f0" : "#f0f8ff",
              border: `1px solid ${
                scanMessage.includes("✓") ? "#4CAF50" : 
                scanMessage.includes("❌") ? "#f44336" : "#2196F3"
              }`,
              borderRadius: "4px",
              color: scanMessage.includes("✓") ? "#2E7D32" : 
                    scanMessage.includes("❌") ? "#C62828" : "#1565C0"
            }}>
              {scanMessage}
            </div>
          )}

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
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
                backgroundColor: scanResult ? "#f0fff0" : "#fff"
              }}
            />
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
              ❌ إلغاء
            </button>
          </div>
        </div>
      </MainModal>
    </div>
  );
};

export default DepartureHR;