import "./sub.css";

const LableData = ({ head, data }) => {
  return (
    <div className="labledata">
      <p>{head}</p>
      <p>{data}</p>
    </div>
  );
};

export default LableData;

      // <LableData head="العميل" data="سامي محمد" />
      // <LableData head="رقم العملية" data="1254" />
