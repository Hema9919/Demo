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
<div class="divider"></div>
        {/* Content */}
        <div>
          {children}
        </div>
        {/* Close Button (left) */}
        <div style={{ textAlign: "center" }}>
  <button
    className="buttonglobal graybutton"
    style={{ marginTop: "10px" }}
    onClick={onClose}
  >
    اغلاق
  </button>
</div>

        {/* <div >

        <button
          className="buttonglobal graybutton"
          style={{ marginTop: "10px" }}
          onClick={() => {
            onClose(); // يغلق المودال
          }}
        >
          اغلاق
        </button>
        </div> */}
      </div>
    </div>
  );
};

export default MainModal;
