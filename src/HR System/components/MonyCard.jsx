import {
  DetailsItems,
  EdittIcon,
  DeleteIcon,
} from "../../components/icons/icons";

const MonyCard = ({ data, type, onEdit, onDelete }) => {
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
        return { borderTop: "4px solid #ff9800", backgroundColor: "#fff8e1" };
      case "discount":
        return { borderTop: "4px solid #f44336", backgroundColor: "#ffebee" };
      case "addition":
        return { borderTop: "4px solid #4caf50", backgroundColor: "#e8f5e9" };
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

  return (
    <div className="operation-card" style={cardStyle}>
      {/* Header */}
      <div className="card-header">
        <h4>
          {getOperationType()} - {data.name}
        </h4>
        <DetailsItems />
      </div>

      {/* Summary */}
      <div className="summary">
        <div className="box">
          <span>نوع العملية</span>
          <strong>{getOperationType()}</strong>
        </div>

        <div className="box">
          <span>القيمة</span>
          <strong>{data.total_amount || data.amount || "0"} ج.م</strong>
        </div>

        {data.reason && (
          <div className="box">
            <span>السبب</span>
            <strong>{data.reason}</strong>
          </div>
        )}

        {data.status && (
          <div className="box">
            <span>الحالة</span>
            <strong
              style={{
                color: data.status === "active" ? "#4caf50" : "#f44336",
                fontWeight: "bold",
              }}
            >
              {data.status === "active" ? "نشط" : "مكتمل"}
            </strong>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="info">
        {type === "advance" && (
          <>
            <div className="row">
              <span>الدفعة الشهرية</span>
              <strong>{data.monthly_amount || "0"} ج.م</strong>
            </div>
            <div className="row">
              <span>عدد الشهور</span>
              <strong>{data.months || "0"}</strong>
            </div>
            <div className="row">
              <span>المبلغ المدفوع</span>
              <strong>{data.paid_months || "0"} ج.م</strong>
            </div>
            <div className="row">
              <span>المبلغ المتبقي</span>
              <strong>{data.remaining_amount || "0"} ج.م</strong>
            </div>
          </>
        )}

        <div className="row">
          <span>تاريخ البداية</span>
          <strong>{data.start_month || "-"}</strong>
        </div>

        <div className="row">
          <span>تاريخ النهاية</span>
          <strong>{data.end_month || "-"}</strong>
        </div>

        <div className="row">
          <span>تاريخ الإضافة</span>
          <strong>{formatDate(data.created_at)}</strong>
        </div>
      </div>

      {/* Action Buttons */}
      <div
        className="card-actions"
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginTop: "20px",
          paddingTop: "15px",
          borderTop: "1px solid #eee",
        }}
      >
        <button
          onClick={handleEditClick}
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
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#388e3c")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#4caf50")}
        >
          <EdittIcon style={{ fontSize: "16px" }} />
          تعديل
        </button>

        <button
          onClick={handleDeleteClick}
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
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#d32f2f")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#f44336")}
        >
          <DeleteIcon style={{ fontSize: "16px" }} />
          حذف
        </button>
      </div>

      <style>{`
        .operation-card {
          transition: transform 0.3s, box-shadow 0.3s;
          border-radius: 10px;
          overflow: hidden;
          height: 100%;
          display: flex;
          flex-direction: column;
          padding: 20px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        
        .operation-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.15);
        }
        
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .card-header h4 {
          margin: 0;
          color: #2c3e50;
          font-size: 18px;
        }
        
        .summary {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
          margin-bottom: 20px;
        }
        
        .box {
          background: white;
          padding: 12px;
          border-radius: 8px;
          border: 1px solid #e0e0e0;
        }
        
        .box span {
          display: block;
          font-size: 12px;
          color: #666;
          margin-bottom: 5px;
        }
        
        .box strong {
          display: block;
          font-size: 16px;
          color: #333;
        }
        
        .info {
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex: 1;
        }
        
        .row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid #eee;
        }
        
        .row span {
          font-size: 14px;
          color: #666;
        }
        
        .row strong {
          font-size: 14px;
          color: #333;
          fontWeight: 600;
        }
        
        .card-actions button {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 8px 15px;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
          transition: background-color 0.3s;
        }
        
        @media (max-width: 768px) {
          .summary {
            grid-template-columns: 1fr;
          }
          
          .card-actions {
            flex-direction: column;
          }
          
          .card-actions button {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default MonyCard;
