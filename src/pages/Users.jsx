// import { useState } from "react";
// import SideBar from "./../components/SideBar";
// import NavNotification from "./../components/NavNotification";
// import Operations from "./../components/Operations";
// import Success from "../components/Subcomponents/Success";
// import {
//   ClientsIcon,
//   EyeIcon,
//   ExelIcon,
//   PDFIcon,
//   FilterIcon,
//   SearchIcon,
//   ClearIcon,
//   Add,
// } from "../components/icons/icons";
// /*MainModel*/
// import MainModal from "../components/MainModelP";

// const User = () => {
//   const [open, setOpen] = useState(false);

//   return (
//     <div>
//       <SideBar />
//       <NavNotification />
//       <Operations
//         title="قائمة المستخدمين"
//         icon={<ClientsIcon />}
//         actions={
//           <>
//             <input type="text" placeholder="بحث" className="inputc"/>
//             <button
//               className="buttonglobal bluebutton"
//               onClick={() => setOpen(true)}
//             >
//               إضافة جديد
//             </button>
//             <button className="operabut green">
//               <EyeIcon />
//             </button>
//             <button className="operabut lightgreen">
//               <FilterIcon />
//             </button>
//             <button className="operabut pink">
//               <PDFIcon />
//             </button>
//             <button className="operabut teal">
//               <ExelIcon />
//             </button>
//           </>
//         }
//         filters={
//           <div className="bodyoperation">
//             <div className="filters">
//               <div className="filter">
//                 <label htmlFor="">المستخدم</label>
//                 <input type="text" placeholder="ابحث" />
//               </div>
//               <div className="filter">
//                 {" "}
//                 <label htmlFor="">الدور</label>
//                 <input type="text" placeholder="ابحث" />
//               </div>
//               <div className="filter">
//                 {" "}
//                 <label htmlFor="">التاريخ</label>
//                 <input type="text" placeholder="ابحث" />
//               </div>
//             </div>
//             <div className="SC">
//               <button
//                 style={{ backgroundColor: "#04307e" }}
//                 className="operabut"
//               >
//                 <SearchIcon />
//               </button>
//               <button
//                 style={{ backgroundColor: "#62b7e5" }}
//                 className="operabut"
//               >
//                 <ClearIcon />
//               </button>
//             </div>
//           </div>
//         }
//       />
//          <MainModal
//         isOpen={open}
//         onClose={() => setOpen(false)}
//         title="إضافة مستخدم جديد"
//         icon={<Add />}
//       >

//         {/* فورم المستخدم */}
//           <div>
//             <form action="" className="formcustmor formuser">
//                 <label htmlFor="">الاسم</label>
//                 <input type="text" />
//                 <label htmlFor="">البريد الالكتروني</label>
//                 <input type="text" />
//                 <label htmlFor="">كلمة المرور</label>
//                 <input type="text" />
//                 <label htmlFor="">الدور</label>
//                 <input type="text" />
//             </form>
//             <button className="buttonglobal bluebutton">اضافة</button>
//           </div>

//       </MainModal>
//     </div>
//   );
// };

// export default User;

import { useState, useEffect } from "react";
import SideBar from "./../components/SideBar";
import NavNotification from "./../components/NavNotification";
import Operations from "./../components/Operations";
import Success from "../components/Subcomponents/Success";
import TableView from "../components/Subcomponents/TableView";
import CardsView from "../components/Subcomponents/CardsView";

import {
  ClientsIcon,
  EyeIcon,
  ExelIcon,
  PDFIcon,
  FilterIcon,
  SearchIcon,
  ClearIcon,
  Add,
  EyeeIcon as ShowPassIcon,
  EyeOffIcon as HidePassIcon,
  DeleteIcon,
  EditIcon,
  EyeeIcon,
} from "../components/icons/icons";

import MainModal from "../components/MainModelP";

const User = () => {
  const [open, setOpen] = useState(false);
  const [showTable, setShowTable] = useState(true); // <-- state للتحكم

  // form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");

  // success message
  const [success, setSuccess] = useState(false);

  // show/hide password
  const [showPass, setShowPass] = useState(false);

  const handleAddUser = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "https://backend.mansourpack.com/api/employee/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name,
            email,
            password,
            role,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);

        // تنظيف الفورم
        setName("");
        setEmail("");
        setPassword("");
        setRole("employee");

        // الرسالة تختفي بعد 3 ثواني — منفصلة عن المودال
        setTimeout(() => {
          setSuccess(false);
        }, 3000);
      } else {
        alert(data.message || "حدث خطأ أثناء إضافة المستخدم");
      }
    } catch (err) {
      console.error(err);
      alert("حدث خطأ في الاتصال بالسيرفر");
    }
  };

  /*Data of tabel*/
  const [users, setUsers] = useState([]);

  const [page, setPage] = useState(1);
  const limit = 10; // ثابت
  const total = users.length;

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "https://backend.mansourpack.com/api/employee/index",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.ok) {
          setUsers(data.data);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchUsers();
  }, []);

  const columns = [
    { label: "#", key: "index" },
    { label: "الاسم", key: "name" },
    { label: "البريد", key: "email" },
    { label: "الدور", key: "role" },
    { label: "تاريخ الإنشاء", key: "created_at" },
  ];
  const actions = [
    (row) => <EyeeIcon onClick={() => console.log("SHOW", row)} />,
    (row) => <EditIcon onClick={() => console.log("EDIT", row)} />,
    (row) => <DeleteIcon onClick={() => console.log("DELETE", row)} />,
  ];
  /*الفلتر*/
  // filters state
  const [filters, setFilters] = useState({
    name: "",
    role: "",
    date: "",
  });
  const filteredUsers = users.filter((user) => {
    const matchName = user.name
      .toLowerCase()
      .includes(filters.name.toLowerCase());
    const matchRole = filters.role ? user.role === filters.role : true;
    const matchDate = filters.date
      ? user.created_at.startsWith(filters.date)
      : true;
    return matchName && matchRole && matchDate;
  });

  return (
    <div>
      <SideBar />
      <NavNotification showTable={showTable} setShowTable={setShowTable} />

      <Operations
        title="قائمة المستخدمين"
        icon={<ClientsIcon />}
        tableData={filteredUsers} // الجدول بعد الفلترة
        columns={columns} // تعريف الأعمدة
        actions={
          <>
            {/* <input type="text" placeholder="بحث" className="inputc" /> */}
            <button
              className="buttonglobal bluebutton"
              onClick={() => setOpen(true)}
            >
              إضافة جديد
            </button>
            {/* <button className="operabut green">
              <EyeIcon />
            </button>
            <button className="operabut lightgreen">
              <FilterIcon />
            </button> */}
            {/* <button className="operabut pink">
              <PDFIcon />
            </button>
            <button className="operabut teal">
              <ExelIcon />
            </button> */}
          </>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label>المستخدم</label>
                <input
                  type="text"
                  placeholder="ابحث"
                  value={filters.name}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </div>

              <div className="filter">
                <label>الدور</label>
                <select
                  value={filters.role}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, role: e.target.value }))
                  }
                >
                  <option value="">الكل</option>
                  <option value="admin">Admin</option>
                  <option value="employee">Employee</option>
                </select>
              </div>

              <div className="filter">
                <label>التاريخ</label>
                <input
                  type="date"
                  value={filters.date}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, date: e.target.value }))
                  }
                />
              </div>
            </div>

            <div className="SC">
              {/* <button
                style={{ backgroundColor: "#04307e" }}
                className="operabut"
              >
                <SearchIcon />
              </button> */}
              <button
                style={{ backgroundColor: "#62b7e5" }}
                className="operabut"
                onClick={() => setFilters({ name: "", role: "", date: "" })}
              >
                <ClearIcon />
              </button>
            </div>
          </div>
        }
      />
{showTable ? (
      <TableView
        tableId="table-to-print"
        columns={columns}
        data={filteredUsers.slice((page - 1) * limit, page * limit)}
        page={page}
        total={filteredUsers.length}
        limit={limit}
        onPageChange={(p) => setPage(p)}
        actions={actions}
      />
      ) : (
      <CardsView
        data={filteredUsers.slice((page - 1) * limit, page * limit)}
        columns={columns}
        actions={actions}
      />
        )}
      <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="إضافة مستخدم جديد"
        icon={<Add />}
      >
        <div>
          <form className="formcustmor formuser">
            <label>الاسم</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label>البريد الالكتروني</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>كلمة المرور</label>
            <div style={{ position: "relative" }}>
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: "100%" }}
              />

              <span
                onClick={() => setShowPass(!showPass)}
                style={{
                  position: "absolute",
                  left: "10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                }}
              >
                {showPass ? <HidePassIcon /> : <ShowPassIcon />}
              </span>
            </div>

            <label>الدور</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="inputlogin"
              style={{ padding: "10px", borderRadius: "8px" }}
            >
              <option value="admin">Admin</option>
              <option value="employee">Employee</option>
            </select>
          </form>

          <button className="buttonglobal bluebutton" onClick={handleAddUser}>
            اضافة
          </button>

          {success && <Success />}
        </div>
      </MainModal>
    </div>
  );
};

export default User;
