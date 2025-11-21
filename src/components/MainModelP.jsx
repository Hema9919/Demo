import React from "react";
import "./css/MainModelP.css";
import "./css/MainModelP.css";
const MainModal = ({ isOpen, onClose, title, icon, children }) => {
  if (!isOpen) return null;

  return (
    <div class="modal-backdrop">
      <div class="modal-box">
        {/* Header */}
        <div className="title">
          {icon && <span className="text-blue-600 text-3xl">{icon}</span>}
          <h5 className="text-2xl font-bold text-gray-800">{title}</h5>
        </div>

        {/* Content */}
        <div>{children}</div>
        {/* Close Button (left) */}
        <button
          className="buttonglobal graybutton"
          style={{ marginTop: "10px" }}
          onClick={() => {
            onClose(); // يغلق المودال
            window.location.reload(); // يعمل ريفريش للصفحة
          }}
        >
          اغلاق
        </button>
      </div>
    </div>
  );
};

export default MainModal;
