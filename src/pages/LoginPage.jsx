import "./css/Pages.css";
import Logo from "../assets/images/mansour.png";
import { GoogleIcon } from "../components/icons/icons";
import { NavLink } from "react-router-dom";
const LoginPage = () => {
  return (
    <div className="login">
      <div className="halfone">
        <div>
          <h2>تسجيل الدخول</h2>
          <h6>قم تسجيل الدخول لحسابك</h6>
          <div className="divider"></div>
          <form action="">
            <label htmlFor="">البريد الالكتروني</label>
            <input type="text" className="inputlogin" />
            <label htmlFor="">كلمة السر</label>
            <input type="text" className="inputlogin" />
            <div className="forget">
            <label htmlFor="">تذكرني</label>
            <input type="checkbox" name="" id="" />
            </div>
          </form>
          <NavLink to="/home">

          <button className="bluebutton buttonglobal">
            
           
            تسجيل الدخول
            
            </button>
          </NavLink>
          <button className="inputlogin buttonglobal">
            تسجيل من خلال جوجل
            <GoogleIcon />
          </button>
        </div>
      </div>
      <div className="halftow">
        <img src={Logo} alt="Logo" />
        <h1>نظام منصور للإدارة</h1>
        <h6>قم تسجيل الدخول لحسابك</h6>
        <div className="threesquer">
          <p></p>
          <p></p>
          <p></p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
