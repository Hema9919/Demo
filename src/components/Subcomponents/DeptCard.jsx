import "../Buyoperation/Buy";

const DeptCard = ({ data, actions }) => {
  if (!data) return null;

  return (
    <div className="operation-card">
      {/* Header */}
      <div className="card-header">
        <h4>{data.client_name}</h4>
        <strong
          style={{
            padding: "5px 10px",
            borderRadius: "8px",
            background:
              data.payment_status_display === "تم السداد"
                ? "#28a745"
                : data.payment_status_display === "مديونية"
                ? "#dc3545"
                : "#6c757d",
            color: "white",
          }}
        >
          {data.payment_status_display}
        </strong>{" "}
      </div>

      {/* Summary */}
      <div className="summary">
        <div className="flexcol full">
          <div className="box">
            <span>القيمة</span>
            <strong>{data.total_price}</strong>
          </div>
          <div className="box">
            <span>الطريقة</span>
            <strong>{data.last_payment_method}</strong>
          </div>
          <div className="box">
            <span>تاريخ العملية</span>
            <strong>{data.created_at}</strong>
          </div>
          {/* الأزرار */}
          {/* <div className="card-footer">
            {actions[0] && (
              <button className="btn-edit">{actions[0](data)}</button>
            )}
            {actions[1] && (
              <button className="btn">{actions[1](data)}</button>
            )}
          </div> */}
          <div
            className="card-footer"
            style={{
              display: "flex",
              justifyContent:"center",
              gap: "10px",
            }}
          >
            {actions[0] && (
              <button className="btn-edit">{actions[0](data)}</button>
            )}
            {actions[1] && <button className="btn">{actions[1](data)}</button>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeptCard;
