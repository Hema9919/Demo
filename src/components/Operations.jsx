import "./css/Operations.css";
const Operations = ({ title, icon, actions, filters, children }) => {
  return (
    <div className="Gside operations">
      {/* Header */}
      <div className="headoperation">
        <div className="title">
          {icon}
          <h5>{title}</h5>
        </div>

        <div className="butopera">

          {/* هنا بيظهر أي أزرار جاية من برّه */}
          {actions}
        </div>
      </div>

      <div className="divider"></div>

      {/* Filters Section */}
      <div className="bodyoperation">
        {/* لو فيه فلاتر من برّه نعرضها */}
        {filters}

        {/* children لو محتاج تعرض أي حاجة تحت الفلاتر */}
        {children}
      </div>
    </div>
  );
};

export default Operations;
