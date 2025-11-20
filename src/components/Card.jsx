import "./css/Card.css";

import {
  OperationsIcon,
  EyeblueIcon,
  EditIcon,
  DeleteIcon,
  ClientsIcon,
  PurchasenumberIcon,
} from "./icons/icons";

const Card = () => {
  return (
    <div className="Gside card">
      {/* Head Section */}
      <div className="headcard">
        <div className="title">
          <OperationsIcon />
          <p>رقم العملية</p>
        </div>
        <div className="stuts">
          <p>قيد التنفيذ</p>
        </div>
      </div>

      <div className="divider"></div>

      {/* Number Section 1 */}
      <div className="number1card">
        <div className="numc">
          <p>الوزن</p>
          <p>515</p>
        </div>
        <div className="numc">
          <p>العدد</p>
          <p>545</p>
        </div>
        <div className="numc">
          <p>النوع</p>
          <p>5214</p>
        </div>
      </div>

      <div className="divider"></div>

      {/* Body Section */}
      <div className="bodycard">
        <div className="bocard">
          <PurchasenumberIcon />
          <div className="numc">
            <p>تاريخ العملية</p>
            <p>12/3/2025</p>
          </div>
        </div>

        <div className="bocard">
          <ClientsIcon />
          <div className="numc">
            <p>العميل</p>
            <p>سامي محمد</p>
          </div>
        </div>

        <div className="bocard">
          <ClientsIcon />
          <div className="numc">
            <p>المستخدم</p>
            <p>سامي محمد</p>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* Number Section 2 */}
      <div className="number2card">
        <div className="num2c">
          <p>طريقة الدفع</p>
          <p>كاش</p>
        </div>
        <div className="num2c">
          <p>المدفوع</p>
          <p>488</p>
        </div>
      </div>

      {/* Operation Buttons */}
      <div className="operationcard">
        <button type="button">
          <EyeblueIcon />
        </button>
        <button type="button">
          <EditIcon />
        </button>
        <button type="button">
          <DeleteIcon />
        </button>
      </div>
    </div>
  );
};

export default Card;
