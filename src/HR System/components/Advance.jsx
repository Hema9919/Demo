

import { useState, useEffect } from "react";
import Success from "../../components/Subcomponents/Success";

const Advance = () => {
  // حالة لتخزين قائمة الموظفين
  const [employees, setEmployees] = useState([]);
    const [success, setSuccess] = useState(false);

  // حالة لتخزين بيانات النموذج
  const [formData, setFormData] = useState({
    employee_id: "",
    total_amount: "",
    months: "",
    start_month: "",
    reason: "",
  });
  // حالة التحميل والأخطاء
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);

  // دالة لجلب بيانات الموظفين عند تحميل المكون
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");
      const token = localStorage.getItem("token");
      
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/employee/index",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`خطأ في الخادم: ${response.status}`);
      }

      const data = await response.json();

      if (data.status && data.data) {
        // نحتفظ فقط بالـ id و name كما طلبت
        const formattedEmployees = data.data.map(emp => ({
          id: emp.id,
          name: emp.name,
          job_title: emp.job_title,
          department: emp.department
        }));
        setEmployees(formattedEmployees);
      } else {
        throw new Error(data.message || "فشل في جلب بيانات الموظفين");
      }
    } catch (err) {
      console.error("Error fetching employees:", err);
      setError(`تعذر تحميل قائمة الموظفين: ${err.message}`);
 
    } finally {
      setLoading(false);
    }
  };

  // دالة لتغيير بيانات النموذج
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // دالة لحساب القسط الشهري
  const calculateMonthlyInstallment = () => {
    if (!formData.total_amount || !formData.months) return 0;
    const amount = parseFloat(formData.total_amount);
    const months = parseInt(formData.months);
    if (amount <= 0 || months <= 0) return 0;
    return (amount / months).toFixed(2);
  };

  // دالة لإرسال النموذج
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // التحقق من البيانات
    if (!formData.employee_id || !formData.total_amount || 
        !formData.months || !formData.start_month || !formData.reason) {
      setError("الرجاء تعبئة جميع الحقول الإلزامية (*)");
      return;
    }

    if (parseFloat(formData.total_amount) <= 0) {
      setError("المبلغ الإجمالي يجب أن يكون أكبر من صفر");
      return;
    }

    if (parseInt(formData.months) <= 0) {
      setError("المدة يجب أن تكون شهراً واحداً على الأقل");
      return;
    }

    try {
      setSubmitLoading(true);
      setError("");
      
      const token = localStorage.getItem("token");
      
      // تحويل التواريخ من YYYY-MM-DD إلى YYYY-MM
      const startMonth = formData.start_month.includes('-') 
        ? formData.start_month.substring(0, 7) 
        : formData.start_month;

      const requestBody = {
        employee_id: parseInt(formData.employee_id),
        total_amount: parseFloat(formData.total_amount),
        months: parseInt(formData.months),
        start_month: startMonth,
        reason: formData.reason,
      };

      console.log("Sending request:", requestBody);

      const response = await fetch(
        "https://backendthree.mansourpack.com/api/hr/addAdvance",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify(requestBody),
        }
      );

      const result = await response.json();
      console.log("Response:", result);

      if (result.status) {
        // إعادة تعيين النموذج
        setFormData({
          employee_id: "",
          total_amount: "",
          months: "",
          start_month: "",
          reason: "",
        });
        
        // إخفاء رسالة النجاح بعد 5 ثواني
        setSuccess(true);
        setTimeout(() => setSuccess(false), 2000);
      } else {
        setError(result.message || "حدث خطأ أثناء إضافة السلفة");
      }
    } catch (err) {
      console.error("Error adding advance:", err);
      setError(`تعذر إرسال البيانات: ${err.message}`);
    } finally {
      setSubmitLoading(false);
    }
  };

  // جلب بيانات الموظفين عند تحميل المكون
  useEffect(() => {
    fetchEmployees();
  }, []);



  // حساب القسط الشهري
  const monthlyInstallment = calculateMonthlyInstallment();

  return (
    <div className="homep">
      <div className="one">
        {/* معلومات الاضافة */}
        <div className="partHr">
          <h5 className="htitle">إضافة سلفة</h5>
          
      

          <form onSubmit={handleSubmit}>
       

            <div className="lableshr">
              <div className="lable full">
                <label>الموظف </label>
                <select 
                  className="full"
                  name="employee_id"
                  value={formData.employee_id}
                  onChange={handleInputChange}
                  required
                  disabled={loading}
                  style={{ padding: "10px", fontSize: "14px" }}
                >
                  <option value="">اختر الموظف</option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name}
                    </option>
                  ))}
                </select>
                {loading && (
                  <div style={{ fontSize: "12px", color: "#666", marginTop: "5px" }}>
                    جاري تحميل قائمة الموظفين...
                  </div>
                )}
              </div>
              
              <div className="lable full">
                <label htmlFor="total_amount">المبلغ الإجمالي</label>
                <input 
                  type="number" 
                  id="total_amount"
                  name="total_amount"
                  value={formData.total_amount}
                  onChange={handleInputChange}
                  required
                  min="1"
                  step="0.01"
                  placeholder="أدخل المبلغ الإجمالي"
                  style={{ padding: "10px", fontSize: "14px" }}
                />
              
              </div>
            </div>
            
            <br />
            
            <div className="lableshr">
              <div className="lable full">
                <label htmlFor="months">المدة (شهور) </label>
                <input 
                  type="number" 
                  id="months"
                  name="months"
                  value={formData.months}
                  onChange={handleInputChange}
                  required
                  min="1"
                  max="60"
                  placeholder="عدد الشهور"
                  style={{ padding: "10px", fontSize: "14px" }}
                />
             
              </div>
              
              <div className="lable full">
                <label htmlFor="start_month">تاريخ بداية المدة </label>
                <input 
                  type="month" 
                  id="start_month"
                  name="start_month"
                  value={formData.start_month}
                  onChange={handleInputChange}
                  required
                  style={{ padding: "10px", fontSize: "14px" }}
                />
                <div style={{ fontSize: "12px", color: "#666", marginTop: "5px" }}>
                  اختر الشهر والسنة لبداية السداد
                </div>
              </div>
            </div>
            
            <br />
            
            {/* عرض حساب القسط الشهري */}
            {monthlyInstallment > 0 && (
              <div style={{
                padding: "20px",
                backgroundColor: "#e8f5e9",
                borderRadius: "8px",
                marginBottom: "25px",
                border: "1px solid #c8e6c9"
              }}>
                <h4 style={{ margin: "0 0 15px 0", color: "#2e7d32", fontSize: "16px" }}>
                  تفاصيل الأقساط الشهرية
                </h4>
                <div style={{ 
                  display: "grid", 
                  gridTemplateColumns: "repeat(3, 1fr)", 
                  gap: "15px",
                  textAlign: "center"
                }}>
                  <div style={{ padding: "10px", backgroundColor: "white", borderRadius: "6px" }}>
                    <div style={{ fontSize: "12px", color: "#666", marginBottom: "5px" }}>المبلغ الإجمالي</div>
                    <div style={{ fontSize: "18px", fontWeight: "bold", color: "#1976d2" }}>
                      {parseFloat(formData.total_amount).toLocaleString("ar-EG")} ج.م
                    </div>
                  </div>
                  <div style={{ padding: "10px", backgroundColor: "white", borderRadius: "6px" }}>
                    <div style={{ fontSize: "12px", color: "#666", marginBottom: "5px" }}>المدة</div>
                    <div style={{ fontSize: "18px", fontWeight: "bold", color: "#ff9800" }}>
                      {formData.months} أشهر
                    </div>
                  </div>
                  <div style={{ padding: "10px", backgroundColor: "white", borderRadius: "6px" }}>
                    <div style={{ fontSize: "12px", color: "#666", marginBottom: "5px" }}>القسط الشهري</div>
                    <div style={{ fontSize: "18px", fontWeight: "bold", color: "#4caf50" }}>
                      {monthlyInstallment} ج.م
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div className="lableshr">
              <div className="lable full">
                <label htmlFor="reason">السبب </label>
                <input 
                  type="text" 
                  id="reason"
                  name="reason"
                  value={formData.reason}
                  onChange={handleInputChange}
                  required
                  placeholder="أدخل سبب السلفة (مثال: سلفة طارئة، علاج، إلخ...)"
                  style={{ padding: "10px", fontSize: "14px" }}
                />
          
              </div>
            </div>
            
            <div className="save" style={{ marginTop: "30px" }}>
              <button 
                type="submit" 
                className="buttonglobal bluebutton"
                disabled={submitLoading || loading}
                style={{
                  padding: "12px 30px",
                  fontSize: "16px",
                  minWidth: "150px",
                  opacity: (submitLoading || loading) ? 0.7 : 1,
                  cursor: (submitLoading || loading) ? "not-allowed" : "pointer"
                }}
              >
                {submitLoading ? (
                  <>
                    <span style={{ marginLeft: "8px" }}>جاري الحفظ...</span>
                  </>
                ) : "حفظ السلفة"}
              </button>
              
       
            </div>
          </form>
        </div>
      </div>
            {success && <Success />}

    </div>
  );
};

export default Advance;