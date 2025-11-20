import "./sub.css";
const UserLable = ({ head, icon, text }) => {
  return (
    <div className="Userlable flexrow">
      {icon}
      <div>
        <p>{head}</p>
        <p>{text}</p>
      </div>
    </div>
  );
};

export default UserLable;

// <Title head="العميل" icon="سامي محمد" />
// <Title head="رقم العملية" icon="1254" />
