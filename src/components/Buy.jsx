import "./css/Buy.css";

import { ClientsIcon } from "./icons/icons";
import LableData from "./Subcomponents/LableData";
import Number from "./Subcomponents/Number";
const Buy = () => {
  return (
    <div className="buy">
      <div className="one">
        <div className="part1">
          <h5 className="htitle">معلومات العملية</h5>
          <div className="lables">
            <div className="lable">
              <label htmlFor="">النوع</label>
              <input type="text" />
            </div>
            <div className="lable">
              <label htmlFor="">النوع</label>
              <input type="text" />
            </div>
            <div className="lable">
              <label htmlFor="">النوع</label>
              <input type="text" />
            </div>
          </div>
        </div>
        <div className="part2">
          <h5 className="htitle">الخصم</h5>
          <div className="lables">
            <div className="lable">
              <label htmlFor="">نوع الخصم</label>
              <input type="text" />
            </div>
            <div className="lable">
              <label htmlFor="">قيمة الخصم</label>
              <input type="text" />
            </div>
          </div>
        </div>
      </div>

      <div className="tow">
        <div className="part1">
          <h5 className="htitle">تفاصيل العميل</h5>
          <div className="lable">
            <label htmlFor="">العميل او المورد</label>
            <input type="text" />
          </div>
          <div className="user">
            <ClientsIcon />
            <LableData head="الاسم" data="خالد محمد" />
          </div>
          <div className="user">
            <ClientsIcon />
            <LableData head="اجمالي الفواتير" data="25456" />
          </div>
          <div className="user">
            <ClientsIcon />
            <LableData head="التصنيف" data="مورد" />
          </div>
          <div className="users">
            <div className="user">
              <ClientsIcon />
              <LableData head="عدد العمليات" data="124587" />
            </div>
            <div className="user">
              <ClientsIcon />
              <LableData head="مدين / دائن" data="511215" />
            </div>
          </div>
        </div>

        <div className="part2">
          <div className="htitle2">
            <h5>الأصناف</h5>
            <div>
              <input type="checkbox" name="" id="" />
              <label>الكل </label>
            </div>
          </div>
          <div className="nameproduct">
            <div className="duteal">
              <input type="checkbox" name="" id="" />
              <label>الصنف </label>
            </div>

            <div className="diteals">
              <LableData head="الوزن" data="25456" />
              <LableData head="الكمية المطلوبة" data="25456" />
              <LableData head="العدد المتوفر" data="25456" />
            </div>
          </div>

          <button className="buttonglobal bluebutton">اضافة</button>
        </div>
      </div>

      <div className="three">
        <div className="part1">
          <h5 className="htitle">معلومات الدفع</h5>
          <div className="lables">
            <div className="lable">
              <label htmlFor="">ضريبة الدفع</label>
              <input type="text" />
            </div>
            <div className="lable">
              <label htmlFor="">المدفوع</label>
              <input type="text" />
            </div>
            <div className="lable">
              <label htmlFor="">ضريبة ارباح تجارية</label>
              <input type="text" />
            </div>
          </div>
        </div>
        <div className="part2">
          <div className="deitales">
            <div className="oned">
              <div>
                <p>المتبقي</p>
                <p>2000</p>
              </div>
              <div>
                <p>السعر الاجمالي</p>
                <p>3000</p>
              </div>
            </div>
            <div className="oned">
              <div>
                <p>المتبقي</p>
                <p>2000</p>
              </div>
              <div>
                <p>السعر الاجمالي</p>
                <p>3000</p>
              </div>
            </div>{" "}
          </div>
        </div>
      </div>

      <div className="four">
        <div className="part1">
          <h5 className="htitle">معلومات الاصناف</h5>
          <div>
            <div className="lables">
              <div className="lable">
                <label htmlFor="">الصنف</label>
                <input type="text" />
              </div>
              <div className="lable">
                <label htmlFor="">المقاس</label>
                <input type="text" />
              </div>
              <div className="lable">
                <label htmlFor="">نوع الصنف</label>
                <input type="text" />
              </div>
              <div className="lable">
                <label htmlFor="">السعر</label>
                <input type="text" />
              </div>
            </div>
            <div className="lables">
              <div className="lable">
                <label htmlFor="">العدد</label>
                <input type="text" />
              </div>
              <div className="lable">
                <label htmlFor="">نسبة المصنعية</label>
                <input type="text" />
              </div>
              <div className="lable">
                <label htmlFor="">السعر</label>
                <input type="text" />
              </div>
              <div className="lable">
                <label htmlFor="">البيان</label>
                <input type="text" />
              </div>
            </div>
            <div className="lables">
              <div className="lable">
                <label htmlFor="">الخصم</label>
                <input type="text" />
              </div>
              <div className="lable">
                <label htmlFor="">قيمة الخصم</label>
                <input type="text" />
              </div>
            </div>
          </div>
          <div className="buttons">
            <button className="buttonglobal bluebutton">اضافة </button>
            <button className="buttonglobal orangebutton">
              حساب مبلغ الاستيراد
            </button>
            <button className="buttonglobal fayroz">حساب وزن البكرة</button>
          </div>
          <div className="table">
            123456789
          </div>
        </div>
      </div>
      <div className="five">
         <div className="numbers">
          <Number head="اجمالي الاسعار" data="2000" />
          <Number head="عدد الاصناف" data="2000" />
          <Number head="ضريبة القيمة المضافة" data="2000" />
          <Number head="الخصم" data="2000" />
                    <Number head="السعر النهائي" data="2000" />

        </div>
      </div>
    </div>
  );
};

export default Buy;
