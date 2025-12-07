import { HomeIcon, UserIcon } from "../icons/icons";
import "./sub.css";

const CardsView = ({ data, actions }) => {
  return (
    <div className="cards-container Gside">
      {data.map((user, idx) => (
        <div className="user-card" key={idx}>
          
          {/* الاسم + ايقونة */}
          <div className="card-header">
            <i className="icon-store"><UserIcon/></i>
            <h3>{user.name}</h3>
          </div>

          <hr />

          {/* الدور */}
          <div className="item-row">
              {/* <i className="small-icon"><UserIcon/></i> */}
            <span className="item-label">الدور</span>
            <span className="item-value">
              {user.role}
            </span>
          </div>

          {/* تاريخ الإضافة */}
          <div className="item-row">
              {/* <i className="small-icon"><UserIcon/></i> */}
            <span className="item-label">تاريخ الإضافة</span>
            <span className="item-value">
              {user.created_at?.slice(0, 10)}
            </span>
          </div>

          {/* الأزرار */}
          <div className="card-footer">
            <button className="btn-edit">{actions[1](user)}</button>
            <button className="btn-deletee">{actions[2](user)}</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardsView;


