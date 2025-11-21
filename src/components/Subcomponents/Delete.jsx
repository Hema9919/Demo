import { DeletIcon } from "../icons/icons";
import MainModal from "../MainModelP";
import "./sub.css"; 

const Delete = ({ isOpen, onClose, onConfirm }) => {
  return (
    <MainModal isOpen={isOpen} onClose={onClose}>
      <div className="delete-wrapper">
        <div className="delete-icon">
          <DeletIcon />
        </div>

        <h3 className="delete-title">هل أنت متأكد من حذف هذا العنصر؟</h3>

        <div className="delete-actions">

          <button className="btn-delete" onClick={onConfirm}>
            حذف
          </button>
          {/* <button className="btn-cancel" onClick={onClose}>
            إلغاء
          </button> */}
        </div>
      </div>
    </MainModal>
  );
};

export default Delete;
