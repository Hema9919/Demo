const Addition = () => {
  return (
    <div className="homep">
      <div className="one">
        {/*معلومات  االاضافة */}
        <div className="partHr">
          <h5 className="htitle">الاضافة</h5>
          <div className="lables">
            <div className="lable full">
              <label>الموظف</label>
              <select className="full">
                <option value="">اختر طريقة الدفع</option>
                <option value="deposit">ايداع</option>
                <option value="cash">نقدي</option>
                <option value="cheque">شيك</option>
              </select>{" "}
            </div>
            <div className="lable full">
              <label htmlFor="">المبلغ</label>
              <input type="number" />
            </div>
            <div className="lable full">
              <label htmlFor="">الاقساط</label>
              <input type="number" />
            </div>
          </div>
          <br></br>
          <div className="lables">
            <div className="lable full">
              <label>السبب</label>
              <select className="full">
                <option value="">اختر طريقة الدفع</option>
                <option value="deposit">ايداع</option>
                <option value="cash">نقدي</option>
                <option value="cheque">شيك</option>
              </select>{" "}
            </div>
            <div className="lable full">
              <label htmlFor="">التاريخ</label>
              <input type="date" />
            </div>
           
          </div>
        </div>
        <br></br>
        <div className="partHr">
          <p className="htitle">قيمة القسط الشهري</p>
          <p>2000</p>
        </div>
      </div>
    </div>
  );
};

export default Addition;
