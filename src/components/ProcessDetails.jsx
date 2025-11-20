import "./css/ProcessDetails.css";
import Title from "./Subcomponents/Title";
import LableData from "./Subcomponents/LableData";
import Number from "./Subcomponents/Number";
import {
  EyedarkblueIcon,
  PrintIcon,
  EditwhiteIcon,
  DeletwhiteIcon,
} from "./icons/icons";
const ProcessDetails = () => {
  return (
    <div className="popupoverlay">
      <div className="processdetails">
        <div className="head">
          <Title head="تفاصيل العملية" icon=<EyedarkblueIcon /> />
          <p>تاريخ انشاء الطلب:12/2/2025</p>
        </div>
        <div className="divider"></div>
        <div className="details">
          <div className="details1">
            <div className="ditail">
              <h5>معلومات الدفع</h5>
              <div class="divider"></div>
              <div className="totalv">
                <LableData head="طريقة الدفع" data="كاش" />
                <LableData head="المدفوع" data="1000" />
                <LableData head="ضريبة أ.ت" data="1000" />
              </div>
            </div>
            <div className="ditail">
              <h5>القيمة المدفوعة</h5>
              <div class="divider"></div>
              <div className="totalv">
                <div className="total">
                  <LableData head="سعر الطن" data="كاش" />
                  <LableData head="المتبقي" data="1000" />
                </div>
                <div className="total">
                  <LableData head="الوزن اجمالي" data="1000" />
                  <LableData head="السعر الاجمالي" data="1000" />
                </div>
              </div>
            </div>
          </div>
          <div className="details2">
            <div className="ditail">
              <h5>تفاصيل العميل</h5>
              <div class="divider"></div>
              <div className="totalv">
                <div className="total">
                  <LableData head="العميل" data="عبدالرحمن" />
                  <LableData head="التاريخ" data="1000" />
                  <LableData head="اجمالي الفواتير" data="1000" />
                  <LableData head="مدين/دائن" data="1000" />
                </div>
                <div className="total">
                  <LableData head="ضريبة أ.ت" data="1000" />
                  <LableData head="عدد العمليات" data="1000" />
                  <LableData head="التصنيف" data="1000" />
                  <LableData head="عدد العمليات" data="1000" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="table"></div>
        <div className="numbers">
          <Number head="اجمالي الاسعار" data="2000" />
          <Number head="عدد الاصناف" data="2000" />
          <Number head="ضريبة القيمة المضافة" data="2000" />
          <Number head="السعر بعد الضريبة" data="2000" />
        </div>
        <div className="buttons">
          <button className="buttonglobal greenbutton">
            <PrintIcon /> طباعة
          </button>
          <button className="buttonglobal bluebutton">
            <EditwhiteIcon /> تعديل
          </button>
          <button className="buttonglobal redbutton">
            <DeletwhiteIcon />
            حذف
          </button>
          <button className="buttonglobal graybutton">اغلاق</button>
        </div>
      </div>
    </div>
  );
};

export default ProcessDetails;
