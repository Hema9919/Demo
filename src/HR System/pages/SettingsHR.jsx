import "../css/HR.css"
import SideBarHR from "../components/SideBarHR";
import NavNotification from "./../../components/NavNotification";
import {
  Add,
} from "../../components/icons/icons";
import { useState } from "react";

const SettingsHR = () => {
  return (
    <div>
      <SideBarHR />
      <NavNotification />
      <div className="settingsHR flexcol">
        {/* Header */}
        <div className="title">
          <span className="text-blue-600 text-3xl">
            <Add />{" "}
          </span>
          <h5 className="text-2xl font-bold text-gray-800">اعدادات الاسعار </h5>
        </div>
        <div style={{ textAlign: "center" }}>
          <form action="">
            <div className="flexrow">
              <div className="full">
                <label>نوع الزيادة</label>
                <select>
                  <option value="">ذكر</option>
                  <option value="">انثى</option>
                </select>
              </div>
              <div className="full">
                <label>قيمة الزيادة في الساعة الواحدة</label>
                <select>
                  <option value="">ذكر</option>
                  <option value="">انثى</option>
                </select>
              </div>
            </div>
            <button className="buttonglobal bluebutton">حفظ</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SettingsHR;
