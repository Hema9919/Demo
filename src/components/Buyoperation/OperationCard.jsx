import "./Buy.css";
import { DetailsItems } from "../icons/icons";

const OperationCard = ({ data, onShowDetails }) => {
  if (!data) return null;

  return (
    <div className="operation-card">
      {/* Header */}
      <div className="card-header">
        <h4>تفاصيل العملية</h4>
        <DetailsItems />
      </div>
      <br></br>
      {/* Summary */}
      <div className="summary">
        <div className="box">
          <span>النوع</span>
          <strong>{data.type || "-"}</strong>
        </div>
        <div className="box">
          <span>العدد</span>
          <strong>{data.items_count || 0}</strong>
        </div>
        <div className="box">
          <span>الوزن</span>
          <strong>{data.total_weight || 0}</strong>
        </div>
      </div>

      {/* Info */}
      <div className="info">
        <div className="row">
          <span>تاريخ العملية</span>
          <strong>{data.date}</strong>
        </div>

        <div className="row">
          <span>العميل</span>
          <strong>{data.client?.name || "غير محدد"}</strong>
        </div>

        <div className="row">
          <span>المستخدم</span>
          <strong>{data.user?.name || "-"}</strong>
        </div>
      </div>

      {/* Payment */}
      <div className="payment">
        <div className="box">
          <span>المدفوع</span>
          <strong>{data.paid}</strong>
        </div>
        <div className="box">
          <span>طريقة الدفع</span>
          <strong>{data.payment_method}</strong>
        </div>
      </div>

      {/* Actions */}
      <div className="actions">
        <button className="details-btn" onClick={() => onShowDetails(data)}>
          عرض تفاصيل الأصناف
        </button>
      </div>
    </div>
  );
};

export default OperationCard;
