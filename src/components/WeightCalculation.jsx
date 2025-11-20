import { Add } from "./icons/icons";
import Title from "./Subcomponents/Title";
import Number from './Subcomponents/Number';
import "./css/WeightCalculation.css";
const WeightCalculation = () => {
  return (
    <div className="popupoverlay">
      <div className="popup calculatW">
        <div className="head">
          <Title head="حساب وزن البكرة" icon=<Add /> />
        </div>
        <div className="divider"></div>
         <div className="part1">
          <h5 className="htitle">تفاصيل ووزن وسعر البكرة</h5>
          <div className="lables">
            <div className="lable">
              <label htmlFor="">الطول</label>
              <input type="text" />
            </div>
            <div className="lable">
              <label htmlFor="">العرض</label>
              <input type="text" />
            </div>
            <div className="lable">
              <label htmlFor="">جراء الورق</label>
              <input type="text" />
            </div>
              <div className="lable">
              <label htmlFor="">سعر المتر</label>
              <input type="text" />
            </div>
              <div className="lable">
              <label htmlFor="">العدد</label>
              <input type="text" />
            </div>
          </div>
        </div>
  <div className="part1">
          <h5 className="htitle">اجمالي</h5>
          <div className="numbers">

              <Number head="سعر البكرة" data="سامي محمد" />
              <Number head="وزن البكرة" data="سامي محمد" />
              <Number head="السعر الاجمالي" data="سامي محمد" />
              <Number head="الوزن الاجمالي" data="سامي محمد" />
              <Number head="سعر الطن" data="سامي محمد" />
          </div>

        </div>
        <div className="divider"></div>

 <div className="buttons">
          <button className="buttonglobal greenbutton">
ترحيل الى الاذن
          </button>
          <button className="buttonglobal fayroz">
نقل واغلاق
          </button>
          <button className="buttonglobal graybutton">
          اغلاق
          </button>
        </div>
      </div>
    </div>
  );
};

export default WeightCalculation;
