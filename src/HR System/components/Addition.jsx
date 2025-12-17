import { useState, useEffect } from "react";
import Success from "../../components/Subcomponents/Success";
const Addition = () => {
  // حالة لتخزين قائمة الموظفين
  const [employees, setEmployees] = useState([]);
  const [success, setSuccess] = useState(false);

  // حالة لتخزين بيانات النموذج
  const [formData, setFormData] = useState({
    employee_id: "",
    amount: "",
    start_month: "",
    end_month: "",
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
      const token = localStorage.getItem("token"); // افترض أن التوكن مخزن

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
        const formattedEmployees = data.data.map((emp) => ({
          id: emp.id,
          name: emp.name,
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

  // دالة لإرسال النموذج
  const handleSubmit = async (e) => {
    e.preventDefault();

    // التحقق من البيانات
    if (
      !formData.employee_id ||
      !formData.amount ||
      !formData.start_month ||
      !formData.reason
    ) {
      setError("الرجاء تعبئة جميع الحقول الإلزامية");
      return;
    }

    if (parseFloat(formData.amount) <= 0) {
      setError("المبلغ يجب أن يكون أكبر من صفر");
      return;
    }

    try {
      setSubmitLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      // تحويل التواريخ من YYYY-MM-DD إلى YYYY-MM إذا لزم الأمر
      const startMonth = formData.start_month.includes("-")
        ? formData.start_month.substring(0, 7)
        : formData.start_month;

      const endMonth = formData.end_month
        ? formData.end_month.includes("-")
          ? formData.end_month.substring(0, 7)
          : formData.end_month
        : startMonth; // إذا لم يتم تحديد نهاية، نجعلها نفس البداية

      const requestBody = {
        employee_id: parseInt(formData.employee_id),
        amount: parseFloat(formData.amount),
        start_month: startMonth,
        end_month: endMonth,
        reason: formData.reason,
      };

      const response = await fetch(
        "https://backendthree.mansourpack.com/api/hr/addBonus",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        }
      );

      const result = await response.json();

      if (result.status) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 2000);

        // إعادة تعيين النموذج
        setFormData({
          employee_id: "",
          amount: "",
          start_month: "",
          end_month: "",
          reason: "",
        });
      } else {
        setError(result.message || "حدث خطأ أثناء إضافة المكافأة");
      }
    } catch (err) {
      console.error("Error adding bonus:", err);
      setError(`تعذر إرسال البيانات: ${err.message}`);
    } finally {
      setSubmitLoading(false);
    }
  };

  // جلب بيانات الموظفين عند تحميل المكون
  useEffect(() => {
    fetchEmployees();
  }, []);

  // دالة مساعدة للحصول على اسم الموظف المحدد
  const getSelectedEmployeeName = () => {
    if (!formData.employee_id) return "";
    const employee = employees.find(
      (emp) => emp.id.toString() === formData.employee_id
    );
    return employee ? employee.name : "";
  };

  return (
    <div className="homep">
      <div className="one">
        {/* معلومات الاضافة */}
        <div className="partHr">
          <h5 className="htitle">مكافأة</h5>

          <form onSubmit={handleSubmit}>
            <div className="lableshr">
              <div className="lable full">
                <label>الموظف</label>
                <select
                  className="full"
                  name="employee_id"
                  value={formData.employee_id}
                  onChange={handleInputChange}
                  required
                  disabled={loading}
                >
                  <option value="">اختر الموظف</option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name}
                    </option>
                  ))}
                </select>
                {formData.employee_id && (
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#666",
                      marginTop: "5px",
                    }}
                  >
                    تم اختيار: <strong>{getSelectedEmployeeName()}</strong>
                  </div>
                )}
              </div>

              <div className="lable full">
                <label htmlFor="amount">المبلغ</label>
                <input
                  type="number"
                  id="amount"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  required
                  min="1"
                  step="0.01"
                  placeholder="أدخل المبلغ"
                />
              </div>
            </div>

            <br></br>

            <div className="lableshr">
              <div className="lable full">
                <label htmlFor="start_month">تاريخ بداية المكافأة</label>
                <input
                  type="month"
                  id="start_month"
                  name="start_month"
                  value={formData.start_month}
                  onChange={handleInputChange}
                  required
                />
                <div
                  style={{ fontSize: "12px", color: "#666", marginTop: "5px" }}
                >
                  اختر الشهر والسنة فقط
                </div>
              </div>

              <div className="lable full">
                <label htmlFor="end_month">تاريخ نهاية المكافأة</label>
                <input
                  type="month"
                  id="end_month"
                  name="end_month"
                  value={formData.end_month}
                  onChange={handleInputChange}
                />
                <div
                  style={{ fontSize: "12px", color: "#666", marginTop: "5px" }}
                >
                  اتركه فارغاً إذا كانت المكافأة لشهر واحد
                </div>
              </div>
            </div>

            <br></br>

            <div className="lableshr">
              <div className="lable full">
                <label htmlFor="reason">السبب</label>
                <input
                  type="text"
                  id="reason"
                  name="reason"
                  value={formData.reason}
                  onChange={handleInputChange}
                  required
                  placeholder="أدخل سبب المكافأة"
                />
              </div>
            </div>

            <div className="save">
              <button
                type="submit"
                className="buttonglobal bluebutton"
                disabled={submitLoading || loading}
              >
                {submitLoading ? "جاري الحفظ..." : "حفظ"}
              </button>

            
            </div>
          </form>
        </div>
      </div>
      {success && <Success />}
    </div>
  );
};

export default Addition;
