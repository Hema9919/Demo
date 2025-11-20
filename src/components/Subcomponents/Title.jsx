import "./sub.css";

const Title = ({ head, icon }) => {
  return (
    <div className="Title">
      <p>{icon}</p>
      <p>{head}</p>
    </div>
  );
};

export default Title;

      // <Title head="العميل" icon="سامي محمد" />
      // <Title head="رقم العملية" icon="1254" />
