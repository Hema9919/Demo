import "../Buyoperation/Buy";
import { DetailsItems } from "../icons/icons";

const SafeCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className="operation-card">
      {/* Header */}
      <div className="card-header">
        <h4>تفاصيل العملية</h4>
        <DetailsItems />
      </div>

      {/* Summary */}
      <div className="summary">
        <div className="box">
          <span>نوع العملية</span>
          <strong>{data.operation_type}</strong>
        </div>

        <div className="box">
          <span>القيمة</span>
          <strong>{data.amount}</strong>
        </div>

        {data.order_number && (
          <div className="box">
            <span>رقم الطلب</span>
            <strong>{data.order_number}</strong>
          </div>
        )}

        {data.cheque_number && (
          <div className="box">
            <span>رقم الشيك</span>
            <strong>{data.cheque_number}</strong>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="info">
        <div className="row">
          <span>البيان</span>
          <strong>{data.description || "-"}</strong>
        </div>

        {data.bank_name && (
          <div className="row">
            <span>اسم البنك</span>
            <strong>{data.bank_name}</strong>
          </div>
        )}

        <div className="row">
          <span>تاريخ العملية</span>
          <strong>{data.created_at}</strong>
        </div>
      </div>
    </div>
  );
};

export default SafeCard;

