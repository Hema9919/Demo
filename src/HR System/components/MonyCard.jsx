// import { DetailsItems, EdittIcon, DeleteIcon } from "../../components/icons/icons";

// const MonyCard = ({ data, type, onEdit, onDelete }) => {
//   if (!data) return null;

//   // دالة لتنسيق التاريخ
//   const formatDate = (dateString) => {
//     if (!dateString) return "-";
//     const date = new Date(dateString);
//     return date.toLocaleDateString("ar-EG", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     });
//   };

//   // تحديد نوع العملية بناءً على type
//   const getOperationType = () => {
//     switch(type) {
//       case "advance":
//         return "سلفة";
//       case "discount":
//         return "خصم";
//       case "addition":
//         return "مكافأة";
//       default:
//         return "عملية";
//     }
//   };

//   // تحديد لون الكارد بناءً على النوع
//   const getCardColor = () => {
//     switch(type) {
//       case "advance":
//         return { borderTop: "4px solid #ff9800", backgroundColor: "#fff8e1" };
//       case "discount":
//         return { borderTop: "4px solid #f44336", backgroundColor: "#ffebee" };
//       case "addition":
//         return { borderTop: "4px solid #4caf50", backgroundColor: "#e8f5e9" };
//       default:
//         return { borderTop: "4px solid #2196f3", backgroundColor: "#e3f2fd" };
//     }
//   };

//   const cardStyle = getCardColor();

//   // معالجة النقر على تعديل
//   const handleEditClick = (e) => {
//     e.stopPropagation();
//     if (onEdit) {
//       onEdit(data);
//     }
//   };

//   // معالجة النقر على حذف
//   const handleDeleteClick = (e) => {
//     e.stopPropagation();
//     if (onDelete) {
//       onDelete(data);
//     }
//   };

//   return (
//     <div className="operation-card" style={cardStyle}>
//       {/* Header */}
//       <div className="card-header">
//         <h4>{getOperationType()} - {data.name}</h4>
//         <DetailsItems />
//       </div>

//       {/* Summary */}
//       <div className="summary">
//         <div className="box">
//           <span>نوع العملية</span>
//           <strong>{getOperationType()}</strong>
//         </div>

//         <div className="box">
//           <span>القيمة</span>
//           <strong>
//             {data.total_amount || data.amount || "0"} ج.م
//           </strong>
//         </div>

//         {data.reason && (
//           <div className="box">
//             <span>السبب</span>
//             <strong>{data.reason}</strong>
//           </div>
//         )}

//         {data.status && (
//           <div className="box">
//             <span>الحالة</span>
//             <strong style={{
//               color: data.status === "active" ? "#4caf50" : "#f44336",
//               fontWeight: "bold"
//             }}>
//               {data.status === "active" ? "نشط" : "مكتمل"}
//             </strong>
//           </div>
//         )}
//       </div>

//       {/* Info */}
//       <div className="info">
//         {type === "advance" && (
//           <>
//             <div className="row">
//               <span>الدفعة الشهرية</span>
//               <strong>{data.monthly_amount || "0"} ج.م</strong>
//             </div>
//             <div className="row">
//               <span>عدد الشهور</span>
//               <strong>{data.months || "0"}</strong>
//             </div>
//             <div className="row">
//               <span>المبلغ المدفوع</span>
//               <strong>{data.paid_months || "0"} ج.م</strong>
//             </div>
//             <div className="row">
//               <span>المبلغ المتبقي</span>
//               <strong>{data.remaining_amount || "0"} ج.م</strong>
//             </div>
//           </>
//         )}

//         <div className="row">
//           <span>تاريخ البداية</span>
//           <strong>{data.start_month || "-"}</strong>
//         </div>

//         <div className="row">
//           <span>تاريخ النهاية</span>
//           <strong>{data.end_month || "-"}</strong>
//         </div>

//         <div className="row">
//           <span>تاريخ الإضافة</span>
//           <strong>{formatDate(data.created_at)}</strong>
//         </div>
//       </div>

//       {/* Action Buttons */}
//       <div className="card-actions" style={{ 
//         display: "flex", 
//         justifyContent: "center", 
//         gap: "10px", 
//         marginTop: "20px",
//         paddingTop: "15px",
//         borderTop: "1px solid #eee"
//       }}>
//         <button
//           onClick={handleEditClick}
//           className="action-btn edit-btn"
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: "5px",
//             padding: "8px 15px",
//             backgroundColor: "#4caf50",
//             color: "white",
//             border: "none",
//             borderRadius: "4px",
//             cursor: "pointer",
//             fontSize: "14px",
//             transition: "background-color 0.3s",
//           }}
//           onMouseEnter={(e) => e.target.style.backgroundColor = "#388e3c"}
//           onMouseLeave={(e) => e.target.style.backgroundColor = "#4caf50"}
//         >
//           <EdittIcon style={{ fontSize: "16px" }} />
//           تعديل
//         </button>

//         <button
//           onClick={handleDeleteClick}
//           className="action-btn delete-btn"
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: "5px",
//             padding: "8px 15px",
//             backgroundColor: "#f44336",
//             color: "white",
//             border: "none",
//             borderRadius: "4px",
//             cursor: "pointer",
//             fontSize: "14px",
//             transition: "background-color 0.3s",
//           }}
//           onMouseEnter={(e) => e.target.style.backgroundColor = "#d32f2f"}
//           onMouseLeave={(e) => e.target.style.backgroundColor = "#f44336"}
//         >
//           <DeleteIcon style={{ fontSize: "16px" }} />
//           حذف
//         </button>
//       </div>

//       <style>{`
//         .operation-card {
//           transition: transform 0.3s, box-shadow 0.3s;
//           border-radius: 10px;
//           overflow: hidden;
//           height: 100%;
//           display: flex;
//           flex-direction: column;
//           padding: 20px;
//           box-shadow: 0 4px 6px rgba(0,0,0,0.1);
//         }
        
//         .operation-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 10px 20px rgba(0,0,0,0.15);
//         }
        
//         .card-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 20px;
//         }
        
//         .card-header h4 {
//           margin: 0;
//           color: #2c3e50;
//           font-size: 18px;
//         }
        
//         .summary {
//           display: grid;
//           grid-template-columns: repeat(2, 1fr);
//           gap: 15px;
//           margin-bottom: 20px;
//         }
        
//         .box {
//           background: white;
//           padding: 12px;
//           border-radius: 8px;
//           border: 1px solid #e0e0e0;
//         }
        
//         .box span {
//           display: block;
//           font-size: 12px;
//           color: #666;
//           margin-bottom: 5px;
//         }
        
//         .box strong {
//           display: block;
//           font-size: 16px;
//           color: #333;
//         }
        
//         .info {
//           display: flex;
//           flex-direction: column;
//           gap: 12px;
//           flex: 1;
//         }
        
//         .row {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           padding: 10px 0;
//           border-bottom: 1px solid #eee;
//         }
        
//         .row span {
//           font-size: 14px;
//           color: #666;
//         }
        
//         .row strong {
//           font-size: 14px;
//           color: #333;
//           fontWeight: 600;
//         }
        
//         .card-actions button {
//           display: flex;
//           align-items: center;
//           gap: 5px;
//           padding: 8px 15px;
//           color: white;
//           border: none;
//           border-radius: 4px;
//           cursor: pointer;
//           font-size: 14px;
//           transition: background-color 0.3s;
//         }
        
//         @media (max-width: 768px) {
//           .summary {
//             grid-template-columns: 1fr;
//           }
          
//           .card-actions {
//             flex-direction: column;
//           }
          
//           .card-actions button {
//             width: 100%;
//             justify-content: center;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default MonyCard;

import { UserIcon, EyeeIcon, EdittIcon, DeleteIcon } from "../../components/icons/icons";

const MonyCard = ({ data, type, onEdit, onDelete, onView }) => {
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

  // تحديد نوع العملية بناءً على type
  const getOperationType = () => {
    switch (type) {
      case "advance":
        return "سلفة";
      case "discount":
        return "خصم";
      case "addition":
        return "مكافأة";
      default:
        return "عملية";
    }
  };

  // تحديد لون الكارد بناءً على النوع
  const getCardColor = () => {
    switch (type) {
      case "advance":
        return { borderTop: "4px solid #4caf50", backgroundColor: "#e8f5e9" };
      case "discount":
        return { borderTop: "4px solid #f44336", backgroundColor: "#ffebee" };
      case "addition":
        return { borderTop: "4px solid #ff9800", backgroundColor: "#fff8e1" };
      default:
        return { borderTop: "4px solid #2196f3", backgroundColor: "#e3f2fd" };
    }
  };

  const cardStyle = getCardColor();

  // معالجة النقر على تعديل
  const handleEditClick = (e) => {
    e.stopPropagation();
    if (onEdit) {
      onEdit(data);
    }
  };

  // معالجة النقر على حذف
  const handleDeleteClick = (e) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete(data);
    }
  };

  // معالجة النقر على عرض
  const handleViewClick = (e) => {
    e.stopPropagation();
    if (onView) {
      onView(data);
    }
  };

  return (
    <div className="user-card" style={{ 
      height: "auto", 
      minHeight: "350px", 
      ...cardStyle,
      borderTop: cardStyle.borderTop || "4px solid #2196f3",
      backgroundColor: cardStyle.backgroundColor || "#e3f2fd"
    }}>
      {/* العنوان والرمز */}
      <div
        className="card-header"
        style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}
      >
        <i className="icon-store">
          <UserIcon />
        </i>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: "0 0 5px 0", color: "#2c3e50", fontSize: "18px" }}>
            {getOperationType()} - {data.name || data.employee_name || "-"}
          </h3>
          <p style={{ margin: "0", color: "#666", fontSize: "14px" }}>
            {getOperationType()}
          </p>
        </div>
        <span
          style={{
            padding: "3px 8px",
            borderRadius: "6px",
            background: type === "addition" ? "#4caf5044" : 
                       type === "advance" ? "#ff980044" : "#f4433644",
            color: type === "addition" ? "#4caf50" : 
                   type === "advance" ? "#ff9800" : "#f44336",
            fontWeight: "bold",
            fontSize: "0.8rem",
          }}
        >
          {getOperationType()}
        </span>
      </div>

      <hr />

      {/* معلومات العملية المالية */}
      <div className="item-row" style={{ marginBottom: "8px" }}>
        <span className="item-label">القيمة:</span>
        <span className="item-value">
          {data.total_amount || data.amount || "0"} ج.م
        </span>
      </div>

      {data.reason && (
        <div className="item-row" style={{ marginBottom: "8px" }}>
          <span className="item-label">السبب:</span>
          <span className="item-value">{data.reason}</span>
        </div>
      )}

      {data.status && (
        <div className="item-row" style={{ marginBottom: "8px" }}>
          <span className="item-label">الحالة:</span>
          <span className="item-value" style={{
            color: data.status === "active" ? "#4caf50" : "#f44336",
            fontWeight: "bold",
          }}>
            {data.status === "active" ? "نشط" : "مكتمل"}
          </span>
        </div>
      )}

      {type === "advance" && (
        <>
          <div className="item-row" style={{ marginBottom: "8px" }}>
            <span className="item-label">الدفعة الشهرية:</span>
            <span className="item-value">{data.monthly_amount || "0"} ج.م</span>
          </div>
          
          <div className="item-row" style={{ marginBottom: "8px" }}>
            <span className="item-label">عدد الشهور:</span>
            <span className="item-value">{data.months || "0"}</span>
          </div>
          
          <div className="item-row" style={{ marginBottom: "8px" }}>
            <span className="item-label">المبلغ المدفوع:</span>
            <span className="item-value">{data.paid_months || "0"} ج.م</span>
          </div>
          
          <div className="item-row" style={{ marginBottom: "8px" }}>
            <span className="item-label">المبلغ المتبقي:</span>
            <span className="item-value">{data.remaining_amount || "0"} ج.م</span>
          </div>
        </>
      )}

      <div className="item-row" style={{ marginBottom: "8px" }}>
        <span className="item-label">تاريخ البداية:</span>
        <span className="item-value">{data.start_month || "-"}</span>
      </div>

      <div className="item-row" style={{ marginBottom: "8px" }}>
        <span className="item-label">تاريخ النهاية:</span>
        <span className="item-value">{data.end_month || "-"}</span>
      </div>

      <div className="item-row" style={{ marginBottom: "8px" }}>
        <span className="item-label">تاريخ الإضافة:</span>
        <span className="item-value">{formatDate(data.created_at)}</span>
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
            onClick={handleViewClick}
          >
            <EyeeIcon />
          </button>
        )}
        
        {onEdit && (
          <button 
            className="btn-edit" 
            onClick={handleEditClick}
          >
            <EdittIcon />
          </button>
        )}
        
        {onDelete && (
          <button 
            className="btn-deletee" 
            onClick={handleDeleteClick}
          >
            <DeleteIcon style={{ color: "red" }} />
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
        
        .card-footer button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          transition: background-color 0.3s;
          background-color: transparent;
        }
        
        .card-footer button:hover {
          background-color: rgba(0,0,0,0.05);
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

export default MonyCard;