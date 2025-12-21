

import { UserIcon,EyeeIcon,EdittIcon,DeleteIcon } from "../../components/icons/icons";

const EmployeesCard = ({ data, onView, onEdit, onDelete }) => {
  // دالة لتنسيق التاريخ
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // دالة لتحويل نوع الجنس
  const getGenderText = (gender) => {
    if (gender === "male") return "ذكر";
    if (gender === "female") return "أنثى";
    return "-";
  };

  // دالة لتحويل نوع الراتب
  const getSalaryTypeText = (salaryType) => {
    if (salaryType === "monthly") return "شهري";
    if (salaryType === "daily") return "يومي";
    return "-";
  };

  // دالة لتحويل الرقم إلى تنسيق عربي
  const formatNumber = (num) => {
    if (!num) return "-";
    return parseFloat(num).toLocaleString("ar-EG");
  };

  return (
    <div className="user-card" style={{ height: "auto", minHeight: "350px" }}>
      {/* اسم الموظف + الدور */}
      <div
        className="card-header"
        style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}
      >
        <i className="icon-store">
          <UserIcon />
        </i>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: "0 0 5px 0", color: "#2c3e50", fontSize: "18px" }}>
            {data.name || "-"}
          </h3>
          <p style={{ margin: "0", color: "#666", fontSize: "14px" }}>
            {data.job_title || "-"} | {data.department || "-"}
          </p>
        </div>
        <span
          style={{
            padding: "3px 8px",
            borderRadius: "6px",
            background: data.role === "admin" ? "#007bff33" : "#28a74544",
            color: data.role === "admin" ? "#007bff" : "#28a745",
            fontWeight: "bold",
            fontSize: "0.8rem",
          }}
        >
          {data.role === "admin" ? "مدير" : "موظف"}
        </span>
      </div>

      <hr />

      {/* معلومات الموظف */}
      <div className="item-row" style={{ marginBottom: "8px" }}>
        <span className="item-label">الرقم القومي:</span>
        <span className="item-value">{data.national_id || "-"}</span>
      </div>
      
      <div className="item-row" style={{ marginBottom: "8px" }}>
        <span className="item-label">رقم الهاتف:</span>
        <span className="item-value">{data.phone || "-"}</span>
      </div>
      
      <div className="item-row" style={{ marginBottom: "8px" }}>
        <span className="item-label">النوع:</span>
        <span className="item-value">{getGenderText(data.gender)}</span>
      </div>
      
      <div className="item-row" style={{ marginBottom: "8px" }}>
        <span className="item-label">عدد الأيام الشهرية:</span>
        <span className="item-value">{data.work_days || "-"}</span>
      </div>
      
      <div className="item-row" style={{ marginBottom: "8px" }}>
        <span className="item-label">نوع الراتب:</span>
        <span className="item-value">{getSalaryTypeText(data.salary_type)}</span>
      </div>
      
     


      {/* الأزرار */}
      <div className="card-footer" style={{ 
        marginTop: "15px", 
        paddingTop: "10px", 
        borderTop: "1px solid #eee",
        display: "flex",
        gap: "10px",
        justifyContent: "center"
      }}>
        {onView && (
          <button 
            className="btn-edit" 
            onClick={() => onView(data)}
            // style={{
            //   display: "flex",
            //   alignItems: "center",
            //   gap: "5px",
            //   padding: "8px 15px",
            //   backgroundColor: "#2196f3",
            //   color: "white",
            //   border: "none",
            //   borderRadius: "4px",
            //   cursor: "pointer",
            //   fontSize: "14px",
            // }}
          >
            <span>        <EyeeIcon />
</span>
          </button>
        )}
        
        {onEdit && (
          <button 
            className="btn-edit" 
            onClick={() => onEdit(data)}
            // style={{
            //   display: "flex",
            //   alignItems: "center",
            //   gap: "5px",
            //   padding: "8px 15px",
            //   backgroundColor: "#4caf50",
            //   color: "white",
            //   border: "none",
            //   borderRadius: "4px",
            //   cursor: "pointer",
            //   fontSize: "14px",
            // }}
          >
            <span>        <EdittIcon />
</span>
          </button>
        )}
        
        {onDelete && (
          <button 
            className="btn-deletee" 
            onClick={() => onDelete(data)}
            // style={{
            //   display: "flex",
            //   alignItems: "center",
            //   gap: "5px",
            //   padding: "8px 15px",
            //   backgroundColor: "#f44336",
            //   color: "white",
            //   border: "none",
            //   borderRadius: "4px",
            //   cursor: "pointer",
            //   fontSize: "14px",
            // }}

          >
            <span>        <DeleteIcon style={{ color: "red" }} />
            </span>
          </button>
        )}
      </div>

      <style>{`
        .item-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .item-label {
          font-size: 12px;
          color: #666;
          font-weight: 500;
          min-width: 120px;
        }
        
        .item-value {
          font-size: 14px;
          color: #333;
          font-weight: 600;
          background-color: #f8f9fa;
          padding: 6px 10px;
          border-radius: 4px;
          border: 1px solid #e9ecef;
          min-width: 120px;
          text-align: left;
        }
        
        .user-card {
          transition: transform 0.3s, box-shadow 0.3s;
          border-radius: 10px;
          overflow: hidden;
          padding: 15px;
          background: white;
          border: 1px solid #e0e0e0;
        }
        
   
        hr {
          margin: 15px 0;
          border: none;
          border-top: 1px solid #eee;
        }
        
        @media (max-width: 768px) {
          .item-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 5px;
          }
          
          .item-value {
            width: 100%;
            text-align: right;
          }
        }
      `}</style>
    </div>
  );
};

export default EmployeesCard;