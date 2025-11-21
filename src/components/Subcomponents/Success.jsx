import { RightIcon } from "../icons/icons";
import "./sub.css";

const Success = () => {
  return (
    <div className="success-toast">
      <RightIcon />
      <h5>تم الإضافة بنجاح</h5>
    </div>
  );
};

export default Success;
