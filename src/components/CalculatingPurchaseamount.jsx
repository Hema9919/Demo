import "./css/CalculatingPurchaseamount.css";

import { Add } from "./icons/icons";
import Title from "./Subcomponents/Title";

const CalculatingPurchaseamount = () => {
  return (
    <div className="popupoverlay">
      <div className="popup calculatP">
        <div className="head">
          <Title head="حساب مبلغ الشراء" icon=<Add /> />
        </div>
        <div className="divider"></div>
                  <div className="lables">
              <div className="lable">
                <label htmlFor="">سعر الصرف</label>
                <input type="text" />
              </div>
              <div className="lable">
                <label htmlFor="">الجمارك</label>
                <input type="text" />
              </div>
              <div className="lable">
                <label htmlFor="">الفوائد</label>
                <input type="text" />
              </div>
              <div className="lable">
                <label htmlFor="">السعر</label>
                <input type="text" />
              </div>
            </div>
               <div className="oned">
              <div>
                <p>المتبقي</p>
                <p>2000</p>
              </div>
            </div>
                    <div className="divider"></div>

            <div className="button">

            <button className="buttonglobal">
                اغلاق
            </button>
            </div>

      </div>
    </div>
  );
};

export default CalculatingPurchaseamount;
