import "./css/AddOperation.css";

import Buy from "./Buy";
import { Add } from "./icons/icons";
import Title from "./Subcomponents/Title";

const AddOperation = () => {
  return(

  <div className="popupoverlay">
   <div className="popup addoperation">
    <div className="head">

          <Title head="اضافة عملية جديدة" icon=<Add /> />
    </div>
      <div className="divider"></div>
<div className="choose">
    <p>نوع العملية</p>
    <div className="check">

<label className="custom-radio">
  <input type="radio" name="payment" value="cash" />
  <span className="circle"></span>
  شراء
</label>

<label className="custom-radio">
  <input type="radio" name="payment" value="visa" />
  <span className="circle"></span>
  بيع
</label>

    </div>

</div>
      <div className="divider"></div>
<Buy/>
<div className="buttons">
    <button className="greenbutton buttonglobal">
حفظ بدون طباعة
    </button>
    <button className="fayroz buttonglobal">
حفظ وطباعة الفاتورة
    </button>
    <button className="graybutton buttonglobal">
        اغلاق
    </button>
</div>

   </div>

  </div>
  );
};

export default AddOperation;
