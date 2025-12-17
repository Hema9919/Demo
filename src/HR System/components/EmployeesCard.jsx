// import "../../components/Buyoperation/Buy.css";
// import { DetailsItems } from "../../components/icons/icons";

// const EmployeesCard = ({ data }) => {
//   if (!data) return null;

//   return (
//     <div className="operation-card">
//       {/* Header */}
//       <div className="card-header">
//         <h4>تفاصيل العملية</h4>
//         <DetailsItems />
//       </div>

//       {/* Summary */}
//       <div className="summary">
//         <div className="box">
//           <span>نوع العملية</span>
//           <strong>{data.operation_type}</strong>
//         </div>

//         <div className="box">
//           <span>القيمة</span>
//           <strong>{data.amount}</strong>
//         </div>

//         {data.order_number && (
//           <div className="box">
//             <span>رقم الطلب</span>
//             <strong>{data.order_number}</strong>
//           </div>
//         )}

//         {data.cheque_number && (
//           <div className="box">
//             <span>رقم الشيك</span>
//             <strong>{data.cheque_number}</strong>
//           </div>
//         )}
//       </div>

//       {/* Info */}
//       <div className="info">
//         <div className="row">
//           <span>البيان</span>
//           <strong>{data.description || "-"}</strong>
//         </div>

//         {data.bank_name && (
//           <div className="row">
//             <span>اسم البنك</span>
//             <strong>{data.bank_name}</strong>
//           </div>
//         )}

//         <div className="row">
//           <span>تاريخ العملية</span>
//           <strong>{data.created_at}</strong>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EmployeesCard;

import "../../components/Buyoperation/Buy.css";
import { DetailsItems, EyeeIcon, EdittIcon, DeleteIcon } from "../../components/icons/icons";

const EmployeesCard = ({ data, onView, onEdit, onDelete }) => {
  if (!data) return null;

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

  return (
    <div className="operation-card employee-card">
      {/* Header with Image and Name */}
      <div className="card-header" style={{ flexDirection: "column", alignItems: "flex-start", gap: "15px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "15px", width: "100%" }}>
          {/* Profile Image */}
          <div
            style={{
              width: "70px",
              height: "70px",
              borderRadius: "50%",
              overflow: "hidden",
              border: "3px solid #e3f2fd",
              flexShrink: 0,
            }}
          >
            {data.personal_image ? (
              <img
                src={`https://backendthree.mansourpack.com/storage/${data.personal_image}`}
                alt="صورة الموظف"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = "none";
                  e.target.parentElement.innerHTML = `
                    <div style="width:100%;height:100%;background-color:#f0f0f0;display:flex;align-items:center;justify-content:center;border-radius:50%;">
                      <span style="font-size:20px;font-weight:bold;color:#2196f3">
                        ${data.name ? data.name.charAt(0) : "?"}
                      </span>
                    </div>
                  `;
                }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundColor: "#f0f0f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "50%",
                }}
              >
                <span style={{ fontSize: "20px", fontWeight: "bold", color: "#2196f3" }}>
                  {data.name ? data.name.charAt(0) : "?"}
                </span>
              </div>
            )}
          </div>

          {/* Name and Basic Info */}
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: "0 0 5px 0", color: "#2c3e50" }}>{data.name || "-"}</h3>
            <p style={{ margin: "0", color: "#666", fontSize: "14px" }}>
              {data.job_title || "-"} | {data.department || "-"}
            </p>
            <p style={{ margin: "5px 0 0 0", color: "#888", fontSize: "12px" }}>
              تاريخ الإضافة: {formatDate(data.created_at)}
            </p>
          </div>

          <DetailsItems />
        </div>
      </div>

      {/* Employee Information Grid */}
      <div className="employee-info-grid">
        <div className="info-row">
          <span className="info-label">الرقم القومي:</span>
          <span className="info-value">{data.national_id || "-"}</span>
        </div>

        <div className="info-row">
          <span className="info-label">رقم الهاتف:</span>
          <span className="info-value">{data.phone || "-"}</span>
        </div>

        <div className="info-row">
          <span className="info-label">النوع:</span>
          <span className="info-value">
            {data.gender === "male" ? "ذكر" : data.gender === "female" ? "أنثى" : "-"}
          </span>
        </div>

        <div className="info-row">
          <span className="info-label">المسمى الوظيفي:</span>
          <span className="info-value">{data.job_title || "-"}</span>
        </div>

        <div className="info-row">
          <span className="info-label">القسم:</span>
          <span className="info-value">{data.department || "-"}</span>
        </div>

        <div className="info-row">
          <span className="info-label">الدور:</span>
          <span className="info-value">{data.role || "-"}</span>
        </div>

        <div className="info-row">
          <span className="info-label">عدد الأيام الشهرية:</span>
          <span className="info-value">{data.work_days || "-"}</span>
        </div>

        <div className="info-row">
          <span className="info-label">نوع الراتب:</span>
          <span className="info-value">
            {data.salary_type === "monthly" ? "شهري" : data.salary_type === "daily" ? "يومي" : "-"}
          </span>
        </div>

        <div className="info-row">
          <span className="info-label">الراتب:</span>
          <span className="info-value">
            {data.salary ? `${parseFloat(data.salary).toLocaleString("ar-EG")} جنيه` : "-"}
          </span>
        </div>

        <div className="info-row">
          <span className="info-label">تاريخ التعيين:</span>
          <span className="info-value">{formatDate(data.start_date)}</span>
        </div>

        <div className="info-row">
          <span className="info-label">المحافظة:</span>
          <span className="info-value">{data.governorate || "-"}</span>
        </div>

        <div className="info-row">
          <span className="info-label">سنوات التقاعد المتبقية:</span>
          <span className="info-value">{data.retirement_years_left || "-"}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="card-actions" style={{ 
        display: "flex", 
        justifyContent: "center", 
        gap: "10px", 
        marginTop: "20px",
        paddingTop: "15px",
        borderTop: "1px solid #eee"
      }}>
        <button
          onClick={() => onView && onView(data)}
          className="action-btn view-btn"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            padding: "8px 15px",
            backgroundColor: "#2196f3",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px",
            transition: "background-color 0.3s",
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = "#1976d2"}
          onMouseLeave={(e) => e.target.style.backgroundColor = "#2196f3"}
        >
          <EyeeIcon style={{ fontSize: "16px" }} />
          عرض
        </button>

        <button
          onClick={() => onEdit && onEdit(data)}
          className="action-btn edit-btn"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            padding: "8px 15px",
            backgroundColor: "#4caf50",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px",
            transition: "background-color 0.3s",
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = "#388e3c"}
          onMouseLeave={(e) => e.target.style.backgroundColor = "#4caf50"}
        >
          <EdittIcon style={{ fontSize: "16px" }} />
          تعديل
        </button>

        <button
          onClick={() => onDelete && onDelete(data)}
          className="action-btn delete-btn"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            padding: "8px 15px",
            backgroundColor: "#f44336",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px",
            transition: "background-color 0.3s",
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = "#d32f2f"}
          onMouseLeave={(e) => e.target.style.backgroundColor = "#f44336"}
        >
          <DeleteIcon style={{ fontSize: "16px" }} />
          حذف
        </button>
      </div>

      <style>{`
        .employee-card {
          transition: transform 0.3s, box-shadow 0.3s;
          border-radius: 10px;
          overflow: hidden;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        
        .employee-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
        
        .employee-info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-top: 15px;
          flex: 1;
        }
        
        .info-row {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .info-label {
          font-size: 12px;
          color: #666;
          font-weight: 500;
        }
        
        .info-value {
          font-size: 14px;
          color: #333;
          font-weight: 600;
          background-color: #f8f9fa;
          padding: 6px 10px;
          border-radius: 4px;
          border: 1px solid #e9ecef;
          min-height: 36px;
          display: flex;
          align-items: center;
        }
        
        @media (max-width: 768px) {
          .employee-info-grid {
            grid-template-columns: 1fr;
          }
        }
        
        .card-header h4 {
          margin: 0;
          color: #2c3e50;
          font-size: 18px;
        }
      `}</style>
    </div>
  );
};

export default EmployeesCard;
