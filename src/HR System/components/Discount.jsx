import { useState, useEffect } from "react";
import Success from "../../components/Subcomponents/Success";

const Discount = () => {
    const [success, setSuccess] = useState(false);
    const [employees, setEmployees] = useState([]);
    const [formData, setFormData] = useState({
        employee_id: "",
        amount: "",
        start_month: "",
        end_month: "",
        reason: ""
    });

    // جلب بيانات الموظفين
    useEffect(() => {
        const fetchEmployees = async () => {
            try {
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

                const data = await response.json();
                if (data.status && data.data) {
                    const formattedEmployees = data.data.map(emp => ({
                        id: emp.id,
                        name: emp.name
                    }));
                    setEmployees(formattedEmployees);
                }
            } catch (error) {
                console.error("Error fetching employees:", error);
            }
        };

        fetchEmployees();
    }, []);

    // تغيير بيانات النموذج
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    // إرسال النموذج
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const token = localStorage.getItem("token");
            const requestBody = {
                employee_id: parseInt(formData.employee_id),
                amount: parseFloat(formData.amount),
                start_month: formData.start_month.substring(0, 7),
                end_month: formData.end_month ? formData.end_month.substring(0, 7) : formData.start_month.substring(0, 7),
                reason: formData.reason
            };

            const response = await fetch(
                "https://backendthree.mansourpack.com/api/hr/addDeduction",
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
                setFormData({
                    employee_id: "",
                    amount: "",
                    start_month: "",
                    end_month: "",
                    reason: ""
                });
                
                setTimeout(() => setSuccess(false), 3000);
            }
        } catch (error) {
            console.error("Error adding deduction:", error);
        }
    };

    return (
        <div className="homep">
            <div className="one">
                <div className="partHr">
                    <h5 className="htitle">الخصم</h5>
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
                                >
                                    <option value="">اختر الموظف</option>
                                    {employees.map(employee => (
                                        <option key={employee.id} value={employee.id}>
                                            {employee.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="lable full">
                                <label>المبلغ</label>
                                <input 
                                    type="number" 
                                    name="amount"
                                    value={formData.amount}
                                    onChange={handleInputChange}
                                    required
                                    min="0"
                                    step="0.01"
                                />
                            </div>
                        </div>
                        <br />
                        <div className="lableshr">
                            <div className="lable full">
                                <label>تاريخ بداية الخصم</label>
                                <input 
                                    type="date" 
                                    name="start_month"
                                    value={formData.start_month}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="lable full">
                                <label>تاريخ نهاية الخصم</label>
                                <input 
                                    type="date" 
                                    name="end_month"
                                    value={formData.end_month}
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>
                        <br />
                        <div className="lableshr">
                            <div className="lable full">
                                <label>السبب</label>
                                <input 
                                    type="text" 
                                    name="reason"
                                    value={formData.reason}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        </div>
                        <div className="save">
                            <button type="submit" className="buttonglobal bluebutton">
                                حفظ
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            {success && <Success />}
        </div>
    );
};

export default Discount;