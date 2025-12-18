import SideBarHR from "../components/SideBarHR";
import NavNotification from "./../../components/NavNotification";
import Operations from "./../../components/Operations";
import {
  ClientsIcon,
  ClearIcon,
  EyeeIcon,
} from "../../components/icons/icons";
import TableView from "./../../components/Subcomponents/TableView";
import { useState, useEffect } from "react";
import Targetnumbers from "./../../components/Targetnumbers";

const WeeklyReportHR = () => {
  const API_URL = "https://backendthree.mansourpack.com/api";
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reportData, setReportData] = useState([]);
  const [mode, setMode] = useState("all"); // 'all' or 'employee'
  const [popupData, setPopupData] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 10;

  // دالة مساعدة للحصول على التوكن
  const getAuthToken = () => {
    return localStorage.getItem('token'); // تأكد من أن المفتاح ('token') مطابق لما تستخدمه في تطبيقك
  };

  // جلب الموظفين عند تحميل المكون
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const token = getAuthToken();
    if (!token) {
      console.error('No authentication token found');
      alert('يرجى تسجيل الدخول مرة أخرى');
      // يمكنك هنا توجيه المستخدم إلى صفحة تسجيل الدخول إذا أردت
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/employee/index`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      // فحص حالة الاستجابة
      if (!response.ok) {
        throw new Error(`فشل طلب الموظفين: ${response.status}`);
      }

      const data = await response.json();
      if (data.status) {
        setEmployees(data.data);
      } else {
        alert(data.message || "حدث خطأ في جلب بيانات الموظفين");
      }
    } catch (error) {
      console.error("Error fetching employees:", error);
      alert(`حدث خطأ في جلب الموظفين: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // البحث والتقرير
  const handleSearch = async () => {
    if (!fromDate || !toDate) {
      alert("الرجاء تحديد الفترة الزمنية");
      return;
    }

    if (mode === "employee" && !selectedEmployee) {
      alert("الرجاء اختيار موظف");
      return;
    }

    const token = getAuthToken();
    if (!token) {
      alert('يرجى تسجيل الدخول مرة أخرى');
      return;
    }

    try {
      setLoading(true);
      const payload = {
        from: fromDate,
        to: toDate,
        ...(mode === "employee" && selectedEmployee && { employee_id: selectedEmployee.id })
      };

      const response = await fetch(`${API_URL}/hr/report`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      // فحص حالة الاستجابة
      if (!response.ok) {
        throw new Error(`فشل طلب التقرير: ${response.status}`);
      }

      const data = await response.json();

      if (data.status) {
        setReportData(data.data);
      } else {
        alert(data.message || "حدث خطأ في جلب البيانات");
      }
    } catch (error) {
      console.error("Error fetching report:", error);
      alert(`حدث خطأ في جلب التقرير: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // ... (بقية الوظائف مثل handleReset و handleViewDetails و handlePrint تبقى كما هي)

  // إعادة تعيين الفلاتر
  const handleReset = () => {
    setFromDate("");
    setToDate("");
    setSelectedEmployee(null);
    setReportData([]);
    setMode("all");
  };

  // عرض تفاصيل الموظف
  const handleViewDetails = (employeeData) => {
    setPopupData(employeeData);
    setShowPopup(true);
  };

  // طباعة التقرير
  const handlePrint = () => {
    // ... (نفس كود الطباعة الموجود في سؤالك)
    const printContent = document.getElementById('table-to-print');
    if (!printContent) return;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>تقرير الموظفين</title>
          <style>
            body { font-family: Arial, sans-serif; direction: rtl; margin: 20px; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: center; }
            th { background-color: #f2f2f2; }
            h2 { color: #333; }
            .section-title { background-color: #f8f9fa; padding: 10px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <h1>تقرير الموظفين</h1>
          <h3>الفترة من ${fromDate} إلى ${toDate}</h3>
          ${printContent.innerHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  // ... (بقية الكود الخاص بتعريف columns، tableData، actions، و JSX يبقى كما هو في سؤالك)
  // تنسيق التاريخ
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("ar-SA");
  };

  // تعريف أعمدة الجدول الرئيسي
  const columns = [
    { label: "#", key: "index" },
    { label: "الاسم", key: "name" },
    { label: "الوظيفة", key: "job_title" },
    { label: "نوع الراتب", key: "salary_type" },
    { label: "الراتب", key: "salary" },
    { label: "تاريخ البدء", key: "start_date" },
    { label: "الراتب الأساسي", key: "base_salary" },
    { label: "إجمالي المكافآت", key: "total_bonuses" },
    { label: "إجمالي الخصومات", key: "total_deductions" },
    { label: "صافي الراتب", key: "net_salary" },
  ];

  // تحضير بيانات الجدول
  const tableData = reportData.map((item, index) => ({
    index: index + 1,
    name: item.employee.name,
    job_title: item.employee.job_title,
    salary_type: item.employee.salary_type === "daily" ? "يومي" : "شهري",
    salary: `${parseFloat(item.employee.salary).toLocaleString("ar-SA")} ر.س`,
    start_date: formatDate(item.employee.start_date),
    base_salary: `${item.summary.base_salary_total.toLocaleString("ar-SA")} ر.س`,
    total_bonuses: `${item.summary.bonuses_total.toLocaleString("ar-SA")} ر.س`,
    total_deductions: `${item.summary.deductions_total.toLocaleString("ar-SA")} ر.س`,
    net_salary: `${item.summary.net_paid.toLocaleString("ar-SA")} ر.س`,
    rawData: item // حفظ البيانات الكاملة للتفاصيل
  }));

  // تعريف الأزرار في الجدول
  const actions = [
    (row) => (
      <span onClick={() => handleViewDetails(row.rawData)} style={{ cursor: "pointer" }}>
        <EyeeIcon />
      </span>
    ),
  ];

  // JSX الرئيسي
  return (
    <div className="homep">
      <SideBarHR />
      <NavNotification />

      <Operations
        title="تقارير اسبوعية او شهرية"
        icon={<ClientsIcon />}
        actions={
          <>
          
          </>
        }
        filters={
          <div className="bodyoperation">
            <form style={{ width: "100%" }} onSubmit={(e) => { e.preventDefault(); handleSearch(); }}>
              <div className="filters">
                {mode === "employee" && (
                  <div className="filter">
                    <label>اسم الموظف</label>
                    <select 
                      value={selectedEmployee?.id || ""} 
                      onChange={(e) => {
                        const emp = employees.find(emp => emp.id == e.target.value);
                        setSelectedEmployee(emp || null);
                      }}
                      style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ddd" }}
                    >
                      <option value="">اختر الموظف</option>
                      {employees.map(emp => (
                        <option key={emp.id} value={emp.id}>{emp.name}</option>
                      ))}
                    </select>
                  </div>
                )}
                <div className="filter">
                  <label>من تاريخ</label>
                  <input 
                    type="month" 
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    required
                  />
                </div>
                <div className="filter">
                  <label>الى تاريخ</label>
                  <input 
                    type="month" 
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="operabut"
                style={{ backgroundColor: "#222222ff", color: "white", width: "20%" }}
                disabled={loading}
              >
                {loading ? "جاري البحث..." : "بحث"}
              </button>
            </form>

            <div className="SC">
              <button
                className="operabut"
                style={{ backgroundColor: "#62b7e5" }}
                onClick={handleReset}
              >
                <ClearIcon />
              </button>
              <button 
                className={`buttonglobal ${mode === "all" ? "orange" : ""}`}
                onClick={() => setMode("all")}
              >
                الكل
              </button>
              <button 
                className={`buttonglobal ${mode === "employee" ? "redc" : ""}`}
                onClick={() => setMode("employee")}
              >
                موظف
              </button>
            </div>
          </div>
        }
      />

      <TableView
        tableId="table-to-print"
        columns={columns}
        data={tableData.slice((page - 1) * limit, page * limit)}
        page={page}
        total={tableData.length}
        limit={limit}
        onPageChange={(p) => setPage(p)}
        actions={actions}
      />

      {/* Popup for employee details */}
      {showPopup && popupData && (
        <div className="popup-overlay" style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "8px",
            width: "90%",
            maxWidth: "1200px",
            maxHeight: "90vh",
            overflow: "auto"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2>تفاصيل الموظف: {popupData.employee.name}</h2>
              <div>
                <button 
                  onClick={() => setShowPopup(false)}
                  style={{ backgroundColor: "#dc3545", color: "white", border: "none", padding: "8px 16px", borderRadius: "4px", marginLeft: "10px", cursor: "pointer" }}
                >
                  إغلاق
                </button>
                <button 
                  onClick={() => {
                    const popupContent = document.getElementById('popup-content');
                    const printWindow = window.open('', '_blank');
                    printWindow.document.write(`
                      <html>
                        <head>
                          <title>تفاصيل الموظف</title>
                          <style>
                            body { font-family: Arial, sans-serif; direction: rtl; margin: 20px; }
                            table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
                            th, td { border: 1px solid #ddd; padding: 8px; text-align: center; }
                            th { background-color: #f2f2f2; }
                            h2 { color: #333; }
                          </style>
                        </head>
                        <body>
                          ${popupContent.innerHTML}
                        </body>
                      </html>
                    `);
                    printWindow.document.close();
                    printWindow.print();
                  }}
                  style={{ backgroundColor: "#28a745", color: "white", border: "none", padding: "8px 16px", borderRadius: "4px", cursor: "pointer" }}
                >
                  طباعة التفاصيل
                </button>
              </div>
            </div>

            <div id="popup-content">
              {/* Summary Table */}
              <div style={{ marginBottom: "30px" }}>
                <h3 style={{ backgroundColor: "#f8f9fa", padding: "10px", borderRadius: "4px" }}>ملخص</h3>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ backgroundColor: "#f2f2f2" }}>
                      <th style={{ padding: "8px", border: "1px solid #ddd" }}>الراتب الأساسي الإجمالي</th>
                      <th style={{ padding: "8px", border: "1px solid #ddd" }}>إجمالي المكافآت</th>
                      <th style={{ padding: "8px", border: "1px solid #ddd" }}>إجمالي الخصومات</th>
                      <th style={{ padding: "8px", border: "1px solid #ddd" }}>السلف المدفوعة</th>
                      <th style={{ padding: "8px", border: "1px solid #ddd" }}>صافي المدفوع</th>
                      <th style={{ padding: "8px", border: "1px solid #ddd" }}>إجمالي السلف</th>
                      <th style={{ padding: "8px", border: "1px solid #ddd" }}>السلف المتبقية</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>{popupData.summary.base_salary_total.toLocaleString("ar-SA")} ر.س</td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>{popupData.summary.bonuses_total.toLocaleString("ar-SA")} ر.س</td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>{popupData.summary.deductions_total.toLocaleString("ar-SA")} ر.س</td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>{popupData.summary.advance_paid.toLocaleString("ar-SA")} ر.س</td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>{popupData.summary.net_paid.toLocaleString("ar-SA")} ر.س</td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>{popupData.summary.advance_total.toLocaleString("ar-SA")} ر.س</td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>{popupData.summary.advance_remaining.toLocaleString("ar-SA")} ر.س</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Payrolls Table */}
              {popupData.payrolls.length > 0 && (
                <div style={{ marginBottom: "30px" }}>
                  <h3 style={{ backgroundColor: "#f8f9fa", padding: "10px", borderRadius: "4px" }}>كشوف المرتبات</h3>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ backgroundColor: "#f2f2f2" }}>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>الشهر</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>الراتب الأساسي</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>إجمالي المكافآت</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>إجمالي الخصومات</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>خصم السلفة</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>صافي الراتب</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>الحالة</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>تاريخ الدفع</th>
                      </tr>
                    </thead>
                    <tbody>
                      {popupData.payrolls.map((payroll, index) => (
                        <tr key={index}>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{payroll.month}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{parseFloat(payroll.base_salary).toLocaleString("ar-SA")} ر.س</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{parseFloat(payroll.total_bonuses).toLocaleString("ar-SA")} ر.س</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{parseFloat(payroll.total_deductions).toLocaleString("ar-SA")} ر.س</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{parseFloat(payroll.advance_deduction).toLocaleString("ar-SA")} ر.س</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{parseFloat(payroll.net_salary).toLocaleString("ar-SA")} ر.س</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{payroll.status === "paid" ? "مدفوع" : "غير مدفوع"}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{payroll.paid_at || "-"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Bonuses Table */}
              {popupData.bonuses.length > 0 && (
                <div style={{ marginBottom: "30px" }}>
                  <h3 style={{ backgroundColor: "#f8f9fa", padding: "10px", borderRadius: "4px" }}>المكافآت</h3>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ backgroundColor: "#f2f2f2" }}>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>#</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>المبلغ</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>من شهر</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>إلى شهر</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>السبب</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>تاريخ الإنشاء</th>
                      </tr>
                    </thead>
                    <tbody>
                      {popupData.bonuses.map((bonus, index) => (
                        <tr key={index}>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{index + 1}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{parseFloat(bonus.amount).toLocaleString("ar-SA")} ر.س</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{bonus.start_month}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{bonus.end_month}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{bonus.reason}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{formatDate(bonus.created_at)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Deductions Table */}
              {popupData.deductions.length > 0 && (
                <div style={{ marginBottom: "30px" }}>
                  <h3 style={{ backgroundColor: "#f8f9fa", padding: "10px", borderRadius: "4px" }}>الخصومات</h3>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ backgroundColor: "#f2f2f2" }}>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>#</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>المبلغ</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>من شهر</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>إلى شهر</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>السبب</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>تاريخ الإنشاء</th>
                      </tr>
                    </thead>
                    <tbody>
                      {popupData.deductions.map((deduction, index) => (
                        <tr key={index}>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{index + 1}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{parseFloat(deduction.amount).toLocaleString("ar-SA")} ر.س</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{deduction.start_month}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{deduction.end_month}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{deduction.reason}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{formatDate(deduction.created_at)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Advances Table */}
              {popupData.advances.length > 0 && (
                <div style={{ marginBottom: "30px" }}>
                  <h3 style={{ backgroundColor: "#f8f9fa", padding: "10px", borderRadius: "4px" }}>السلف</h3>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ backgroundColor: "#f2f2f2" }}>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>#</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>المبلغ الإجمالي</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>القسط الشهري</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>عدد الأشهر</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>الأشهر المدفوعة</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>من شهر</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>إلى شهر</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>المبلغ المتبقي</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>الحالة</th>
                        <th style={{ padding: "8px", border: "1px solid #ddd" }}>السبب</th>
                      </tr>
                    </thead>
                    <tbody>
                      {popupData.advances.map((advance, index) => (
                        <tr key={index}>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{index + 1}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{parseFloat(advance.total_amount).toLocaleString("ar-SA")} ر.س</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{parseFloat(advance.monthly_amount).toLocaleString("ar-SA")} ر.س</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{advance.months}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{advance.paid_months}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{advance.start_month}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{advance.end_month}</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{parseFloat(advance.remaining_amount).toLocaleString("ar-SA")} ر.س</td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                            {advance.status === "active" ? "نشط" : "مكتمل"}
                          </td>
                          <td style={{ padding: "8px", border: "1px solid #ddd" }}>{advance.reason}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {popupData.payrolls.length === 0 && 
               popupData.bonuses.length === 0 && 
               popupData.deductions.length === 0 && 
               popupData.advances.length === 0 && (
                <p style={{ textAlign: "center", padding: "20px", color: "#666" }}>
                  لا توجد بيانات تفصيلية لهذا الموظف في الفترة المحددة
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeeklyReportHR;