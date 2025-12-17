import { ShopIcon } from "../icons/icons";
// { label: "اسم الصنف", key: "item_name" },
//     { label: "نوع الكرتونة", key: "carton_type_name" },
//     { label: "الوزن المسحوب", key: "pulled_weight" },
//     { label: "العدد", key: "count" },
//     { label: "إجمالي الوزن", key: "total_weight" },
//     { label: "التاريخ", key: "created_at" },
const ProductionCard = ({ data, actions }) => {
  return (
    <div className="cards-container Gside">
      {data.map((item, idx) => (
        <div className="user-card" key={idx}>
          {/* اسم الصنف + الحالة */}
          <div
            className="card-header"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            {/* <i className="icon-store">
              <ShopIcon />
            </i> */}
            <h3>{item.item_name}</h3>
            {/* <span
              style={{
                padding: "3px 8px",
                borderRadius: "6px",
                background: item.status === "مطلوب" ? "#ff000033" : "#00aa0044",
                color: item.status === "مطلوب" ? "red" : "green",
                fontWeight: "bold",
                fontSize: "0.8rem",
                marginRight:"50px"
              }}
            >
              {item.status}
            </span> */}
          </div>

          <hr />

          {/* المخزون / الحد الأدنى / الوزن المتوفر */}
          <div className="item-row">
            <span className="item-label">نوع الكرتونة</span>
            <span className="item-value">{item.carton_type_name}</span>
          </div>
          <div className="item-row">
            <span className="item-label">الوزن المسحوب</span>
            <span className="item-value">{item.pulled_weight}</span>
          </div>
          <div className="item-row">
            <span className="item-label">العدد</span>
            <span className="item-value">{item.count}</span>
          </div>

          <div className="item-row">
            <span className="item-label">إجمالي الوزن</span>
            <span className="item-value">{item.total_weight}</span>
          </div>

          {/* تاريخ الإضافة */}
          <div className="item-row">
            <span className="item-label">تاريخ الإضافة</span>
            <span className="item-value">{item.created_at?.slice(0, 10)}</span>
          </div>

          {/* الأزرار */}
          <div className="card-footer">
            {actions[0] && (
              <button className="btn-edit">{actions[0](item)}</button>
            )}
            {actions[1] && (
              <button className="btn-deletee">{actions[1](item)}</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductionCard;
