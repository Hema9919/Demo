// import "./css/Pages.css";
// import Logo from "../assets/images/mansour.png";
// import { GoogleIcon } from "../components/icons/icons";
// import { NavLink } from "react-router-dom";
// const LoginPage = () => {
//   return (
//     <div className="login">
//       <div className="halfone">
//         <div>
//           <h2>تسجيل الدخول</h2>
//           <h6>قم تسجيل الدخول لحسابك</h6>
//           <div className="divider"></div>
//           <form action="">
//             <label htmlFor="">البريد الالكتروني</label>
//             <input type="text" className="inputlogin" />
//             <label htmlFor="">كلمة السر</label>
//             <input type="text" className="inputlogin" />
//             <div className="forget">
//             <label htmlFor="">تذكرني</label>
//             <input type="checkbox" name="" id="" />
//             </div>
//           </form>
//           <NavLink to="/home">

//           <button className="bluebutton buttonglobal">
            
           
//             تسجيل الدخول
            
//             </button>
//           </NavLink>
//           <button className="inputlogin buttonglobal">
//             تسجيل من خلال جوجل
//             <GoogleIcon />
//           </button>
//         </div>
//       </div>
//       <div className="halftow">
//         <img src={Logo} alt="Logo" />
//         <h1>نظام منصور للإدارة</h1>
//         <h6>قم تسجيل الدخول لحسابك</h6>
//         <div className="threesquer">
//           <p></p>
//           <p></p>
//           <p></p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;


import "./css/Loginpage.css";
import Logo from "../assets/images/mansour.png";
import { GoogleIcon } from "../components/icons/icons";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://backend.mansourpack.com/api/CompanyName/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        // حفظ التوكن لو الـ API بيرجعه
        if (data.token) {
          localStorage.setItem("token", data.token);
        }

        // تحويل لصفحة الهوم
        navigate("/home");
      } else {
        alert(data.message || "خطأ في تسجيل الدخول");
      }
    } catch (error) {
      alert("حدث خطأ… حاول لاحقًا");
      console.error(error);
    }
  };
  return (
    <div className="login">


      <div className="halfone">
        <div className="form">
          <h2>تسجيل الدخول</h2>
          <h6>قم تسجيل الدخول لحسابك</h6>
          <div className="divider"></div>
          <form onSubmit={handleLogin}>
            <label htmlFor="">البريد الالكتروني</label>
            <input
              type="text"
              className="inputlogin"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label htmlFor="">كلمة السر</label>
            <input
              type="password"
              className="inputlogin"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {/* <div className="forget">
              <label htmlFor="">تذكرني</label>
              <input type="checkbox" />
            </div> */}

            <button type="submit" className="bluebutton buttonglobal">
              تسجيل الدخول
            </button>
          </form>
          <button className="googlebutton buttonglobal">
            <GoogleIcon />
            تسجيل من خلال جوجل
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
