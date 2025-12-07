// import { useState, useEffect } from "react";
// import SideBar from "./../components/SideBar";
// import NavNotification from "./../components/NavNotification";
// import Operations from "./../components/Operations";
// import Success from "../components/Subcomponents/Success";
// import TableView from "../components/Subcomponents/TableView";
// import CardsView from "../components/Subcomponents/CardsView";

// import {
//   ClientsIcon,

//   ClearIcon,
//   Add,
//   EyeeIcon as ShowPassIcon,
//   EyeOffIcon as HidePassIcon,
//   DeleteIcon,
//   EdittIcon,
//   EyeeIcon,
// } from "../components/icons/icons";

// import MainModal from "../components/MainModelP";
// import Delete from "./../components/Subcomponents/Delete";

// const User = () => {
//   const [open, setOpen] = useState(false);
//   const [showTable, setShowTable] = useState(true); // <-- state للتحكم

//   // form states
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("employee");

//   // success message
//   const [success, setSuccess] = useState(false);

//   // show/hide password
//   const [showPass, setShowPass] = useState(false);

//   const handleAddUser = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       const response = await fetch(
//         "https://backendtwo.mansourpack.com/api/employee/register",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify({
//             name,
//             email,
//             password,
//             role,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (response.ok) {
//         setSuccess(true);

//         // تنظيف الفورم
//         setName("");
//         setEmail("");
//         setPassword("");
//         setRole("employee");

//         // الرسالة تختفي بعد 3 ثواني — منفصلة عن المودال
//         setTimeout(() => {
//           setSuccess(false);
//         }, 3000);
//       } else {
//         alert(data.message || "حدث خطأ أثناء إضافة المستخدم");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("حدث خطأ في الاتصال بالسيرفر");
//     }
//   };

//   /*Data of tabel*/
//   const [users, setUsers] = useState([]);

//   const [page, setPage] = useState(1);
//   const limit = 10; // ثابت
//   // const total = users.length;

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         const response = await fetch(
//           "https://backendtwo.mansourpack.com/api/employee/index",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//               Accept: "application/json",
//             },
//           }
//         );

//         // قراءة الريسبونس مرة واحدة فقط
//         const text = await response.text();
//         console.log("SERVER RESPONSE:", text);

//         // محاولة تحويله إلى JSON
//         let data;
//         try {
//           data = JSON.parse(text);
//         } catch (err) {
//           console.error("Response is NOT valid JSON");
//           return;
//         }

//         if (response.ok) {
//           setUsers(data.data);
//         } else {
//           console.error("Backend returned error:", data);
//         }
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchUsers();
//   }, []);

//   const columns = [
//     { label: "#", key: "index" },
//     { label: "الاسم", key: "name" },
//     { label: "البريد", key: "email" },
//     { label: "الدور", key: "role" },
//     { label: "تاريخ الإنشاء", key: "created_at" },
//   ];

//   const [openShow, setOpenShow] = useState(false);
//   const [openEdit, setOpenEdit] = useState(false);
//   const [openDelete, setOpenDelete] = useState(false);
//   const [selectedUser, setSelectedUser] = useState(null);
//   const token = localStorage.getItem("token");

//   // 1️⃣ Show API
//   const fetchUserDetails = async (id) => {
//     const res = await fetch(
//       `https://backendtwo.mansourpack.com/api/employee/show/${id}`,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       }
//     );
//     const data = await res.json();
//     return data.data;
//   };

//   // 2️⃣ Update API
//   const updateUser = async (id, formData) => {
//     const res = await fetch(
//       `https://backendtwo.mansourpack.com/api/employee/update/${id}`,
//       {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//         body: formData,
//       }
//     );
//     return await res.json();
//   };

//   // 3️⃣ Delete API
//   const deleteUser = async (id) => {
//     const res = await fetch(
//       `https://backendtwo.mansourpack.com/api/employee/destroy`,
//       {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ id }),
//       }
//     );
//     return await res.json();
//   };
//   const actions = [
//     // 👁 Show
//     (row) => (
//       <EyeeIcon
//         onClick={async () => {
//           const details = await fetchUserDetails(row.id);
//           setSelectedUser(details);
//           setOpenShow(true);
//         }}
//       />
//     ),

//     // ✏ Edit
//     (row) => (
//       <EdittIcon
//         onClick={async () => {
//           const details = await fetchUserDetails(row.id);
//           setSelectedUser(details);
//           setOpenEdit(true);
//         }}
//       />
//     ),

//     // 🗑 Delete
//     (row) => (
//       <DeleteIcon
//         onClick={() => {
//           setSelectedUser(row);
//           setOpenDelete(true);
//         }}
//       />
//     ),
//   ];

//   /*الفلتر*/
//   // filters state
//   const [filters, setFilters] = useState({
//     name: "",
//     role: "",
//     date: "",
//   });
//   const filteredUsers = users.filter((user) => {
//     const matchName = user.name
//       .toLowerCase()
//       .includes(filters.name.toLowerCase());
//     const matchRole = filters.role ? user.role === filters.role : true;
//     const matchDate = filters.date
//       ? user.created_at.startsWith(filters.date)
//       : true;
//     return matchName && matchRole && matchDate;
//   });

//   return (
//     <div>
//       <SideBar />
//       <NavNotification showTable={showTable} setShowTable={setShowTable} />
//       <Operations
//         title="قائمة المستخدمين"
//         icon={<ClientsIcon />}
//         tableData={filteredUsers} // الجدول بعد الفلترة
//         columns={columns} // تعريف الأعمدة
//         actions={
//           <>
//             {/* <input type="text" placeholder="بحث" className="inputc" /> */}
//             <button
//               className="buttonglobal bluebutton"
//               onClick={() => setOpen(true)}
//             >
//               إضافة جديد
//             </button>
//             {/* <button className="operabut green">
//               <EyeIcon />
//             </button>
//             <button className="operabut lightgreen">
//               <FilterIcon />
//             </button> */}
//             {/* <button className="operabut pink">
//               <PDFIcon />
//             </button>
//             <button className="operabut teal">
//               <ExelIcon />
//             </button> */}
//           </>
//         }
//         filters={
//           <div className="bodyoperation">
//             <div className="filters">
//               <div className="filter">
//                 <label>المستخدم</label>
//                 <input
//                   type="text"
//                   placeholder="ابحث بالاسم"
//                   value={filters.name}
//                   onChange={(e) =>
//                     setFilters((prev) => ({ ...prev, name: e.target.value }))
//                   }
//                 />
//               </div>

//               <div className="filter">
//                 <label>الدور</label>
//                 <select
//                   value={filters.role}
//                   onChange={(e) =>
//                     setFilters((prev) => ({ ...prev, role: e.target.value }))
//                   }
//                 >
//                   <option value="">الكل</option>
//                   <option value="admin">Admin</option>
//                   <option value="employee">Employee</option>
//                 </select>
//               </div>

//               <div className="filter">
//                 <label>التاريخ</label>
//                 <input
//                   type="date"
//                   value={filters.date}
//                   onChange={(e) =>
//                     setFilters((prev) => ({ ...prev, date: e.target.value }))
//                   }
//                 />
//               </div>
//             </div>

//             <div className="SC">
//               {/* <button
//                 style={{ backgroundColor: "#04307e" }}
//                 className="operabut"
//               >
//                 <SearchIcon />
//               </button> */}
//               <button
//                 style={{ backgroundColor: "#62b7e5" }}
//                 className="operabut"
//                 onClick={() => setFilters({ name: "", role: "", date: "" })}
//               >
//                 <ClearIcon />
//               </button>
//             </div>
//           </div>
//         }
//       />
//       {showTable ? (
//         <TableView
//           tableId="table-to-print"
//           columns={columns}
//           data={filteredUsers.slice((page - 1) * limit, page * limit)}
//           page={page}
//           total={filteredUsers.length}
//           limit={limit}
//           onPageChange={(p) => setPage(p)}
//           actions={actions}
//         />
//       ) : (
//         <CardsView
//           data={filteredUsers.slice((page - 1) * limit, page * limit)}
//           columns={columns}
//           actions={actions}
//         />
//       )}

//       <MainModal
//         isOpen={open}
//         onClose={() => setOpen(false)}
//         title="إضافة مستخدم جديد"
//         icon={<Add />}
//       >
//         <div>
//           <form className="formcustmor formuser">
//             <label>الاسم</label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//             />

//             <label>البريد الالكتروني</label>
//             <input
//               type="text"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />

//             <label>كلمة المرور</label>
//             <div style={{ position: "relative" }}>
//               <input
//                 type={showPass ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 style={{ width: "100%" }}
//               />

//               <span
//                 onClick={() => setShowPass(!showPass)}
//                 style={{
//                   position: "absolute",
//                   left: "10px",
//                   top: "50%",
//                   transform: "translateY(-50%)",
//                   cursor: "pointer",
//                 }}
//               >
//                 {showPass ? <HidePassIcon /> : <ShowPassIcon />}
//               </span>
//             </div>

//             <label>الدور</label>
//             <select
//               value={role}
//               onChange={(e) => setRole(e.target.value)}
//               className="inputlogin"
//               style={{ padding: "10px", borderRadius: "8px" }}
//             >
//               <option value="admin">Admin</option>
//               <option value="employee">Employee</option>
//             </select>
//           </form>

//           <button className="buttonglobal bluebutton" onClick={handleAddUser}>
//             اضافة
//           </button>

//           {success && <Success />}
//         </div>
//       </MainModal>
//       {/* Modal العرض (SHOW) */}
//       <MainModal
//         isOpen={openShow}
//         onClose={() => setOpenShow(false)}
//         title="بيانات المستخدم"
//       >
//         {selectedUser && (
//           <div className="userinfo">
//             <p>
//               <b>الاسم:</b> {selectedUser.name}
//             </p>
//             <p>
//               <b>البريد:</b> {selectedUser.email}
//             </p>
//             <p>
//               <b>الدور:</b> {selectedUser.role}
//             </p>
//             <p>
//               <b>تاريخ الإضافة:</b> {selectedUser.created_at}
//             </p>
//           </div>
//         )}
//       </MainModal>
//       {/* خامساً: Modal التعديل (EDIT) */}
//       <MainModal
//         isOpen={openEdit}
//         onClose={() => setOpenEdit(false)}
//         title="تعديل مستخدم"
//       >
//         {selectedUser && (
//           <>
//             <form className="formcustmor formuser">
//               <label>الاسم</label>
//               <input
//                 type="text"
//                 value={selectedUser.name}
//                 onChange={(e) =>
//                   setSelectedUser({ ...selectedUser, name: e.target.value })
//                 }
//               />

//               <label>البريد</label>
//               <input
//                 type="email"
//                 value={selectedUser.email}
//                 onChange={(e) =>
//                   setSelectedUser({ ...selectedUser, email: e.target.value })
//                 }
//               />

//               <label>الدور</label>
//               <select
//                 value={selectedUser.role}
//                 onChange={(e) =>
//                   setSelectedUser({ ...selectedUser, role: e.target.value })
//                 }
//               >
//                 <option value="admin">Admin</option>
//                 <option value="employee">Employee</option>
//               </select>
//             </form>

//             <button
//               className="buttonglobal bluebutton"
//               onClick={async () => {
//                 const formData = new FormData();
//                 formData.append("name", selectedUser.name);
//                 formData.append("email", selectedUser.email);
//                 formData.append("role", selectedUser.role);

//                 const res = await updateUser(selectedUser.id, formData);
//                 console.log("UPDATED:", res);

//                 setOpenEdit(false);
//               }}
//             >
//               حفظ التعديلات
//             </button>
//           </>
//         )}
//       </MainModal>
//       {/* 🗑 سادساً: Popup الحذف */}
//       {openDelete && (
//         <Delete
//           onConfirm={async () => {
//             await deleteUser(selectedUser.id);
//             setOpenDelete(false);
//           }}
//           onCancel={() => setOpenDelete(false)}
//         />
//       )}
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
  ClearIcon,
  Add,
  EyeeIcon as ShowPassIcon,
  EyeOffIcon as HidePassIcon,
  DeleteIcon,
  EdittIcon,
  EyeeIcon,
} from "../components/icons/icons";
import MainModal from "../components/MainModelP";
import Delete from "./../components/Subcomponents/Delete";

const User = () => {
  const [open, setOpen] = useState(false);
  const [showTable, setShowTable] = useState(true);
  // ADD USER FORM
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [success, setSuccess] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 10;
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "https://backendtwo.mansourpack.com/api/employee/index",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const text = await response.text();
      console.log("SERVER RESPONSE:", text);

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        console.error("Invalid JSON Response");
        return;
      }

      if (response.ok) setUsers(data.data);
      else console.error("Backend error:", data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "https://backendtwo.mansourpack.com/api/employee/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ name, email, password, role }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);
        fetchUsers();
        setName("");
        setEmail("");
        setPassword("");
        setRole("employee");
        setTimeout(() => setSuccess(false), 3000);
      } else alert(data.message || "خطأ أثناء إضافة المستخدم");
    } catch {
      alert("خطأ بالاتصال بالسيرفر");
    }
  };

  // ACTIONS FUNCTIONS
  const fetchUserDetails = async (id) => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `https://backendtwo.mansourpack.com/api/employee/show/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const data = await res.json();
    return data.data;
  };

  const updateUser = async (id, formData) => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `https://backendtwo.mansourpack.com/api/employee/update/${id}`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      }
    );

    return await res.json();
  };

  // const deleteUser = async (id) => {
  //   const token = localStorage.getItem("token");

  //   const res = await fetch(
  //     `https://backendtwo.mansourpack.com/api/employee/destroy`,
  //     {
  //       method: "POST",
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({ id }),
  //     }
  //   );

  //   return await res.json();
  // };

  // ACTION MODALS STATES
  const [openShow, setOpenShow] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleDelete = async () => {
    if (!selectedUser) return;

    const token = localStorage.getItem("token");

    try {
      const res = await fetch(
        `https://backendtwo.mansourpack.com/api/employee/destroy/${selectedUser.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      if (res.ok) {
        console.log("DELETED SUCCESS");
        setOpenDelete(false);
        fetchUsers(); // تحديث القائمة بعد الحذف
      }
    } catch (err) {
      console.error(err);
    }
  };

  // FILTERS
  const [filters, setFilters] = useState({
    name: "",
    role: "",
    date: "",
  });

  const filteredUsers = users.filter((u) => {
    const matchName = u.name.toLowerCase().includes(filters.name.toLowerCase());
    const matchRole = filters.role ? u.role === filters.role : true;
    const matchDate = filters.date
      ? u.created_at.startsWith(filters.date)
      : true;
    return matchName && matchRole && matchDate;
  });

  const columns = [
    { label: "#", key: "index" },
    { label: "الاسم", key: "name" },
    { label: "البريد", key: "email" },
    { label: "الدور", key: "role" },
    { label: "تاريخ الإنشاء", key: "created_at" },
  ];
  
  const actions = [
    (row) => (
      <span
        onClick={async () => {
          const details = await fetchUserDetails(row.id);
          setSelectedUser(details);
          setOpenShow(true);
        }}
      >
        <EyeeIcon style={{ cursor: "pointer" }} />
      </span>
    ),

    (row) => (
      <span
        onClick={async () => {
          const details = await fetchUserDetails(row.id);
          setSelectedUser(details);
          setOpenEdit(true);
        }}
      >
        <EdittIcon style={{ cursor: "pointer" }} />
      </span>
    ),

    (row) => (
      <span
        onClick={() => {
          setSelectedUser(row);
          setOpenDelete(true);
        }}
      >
        <DeleteIcon style={{ cursor: "pointer" }} />
      </span>
    ),
  ];

  return (
    <div>
      <SideBar />
      <NavNotification showTable={showTable} setShowTable={setShowTable} />

      <Operations
        title="قائمة المستخدمين"
        icon={<ClientsIcon />}
        tableData={filteredUsers}
        columns={columns}
        actions={
          <button
            className="buttonglobal bluebutton"
            onClick={() => setOpen(true)}
          >
            إضافة جديد
          </button>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label>المستخدم</label>
                <input
                  type="text"
                  placeholder="ابحث بالاسم"
                  value={filters.name}
                  onChange={(e) =>
                    setFilters({ ...filters, name: e.target.value })
                  }
                />
              </div>

              <div className="filter">
                <label>الدور</label>
                <select
                  value={filters.role}
                  onChange={(e) =>
                    setFilters({ ...filters, role: e.target.value })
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
                    setFilters({ ...filters, date: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="SC">
              <button
                className="operabut"
                style={{ backgroundColor: "#62b7e5" }}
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
      {/* ADD USER MODAL */}
      <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="إضافة مستخدم جديد"
        icon={<Add />}
      >
        <div>
          <form className="formcustmor formuser">
            <label>الاسم</label>
            <input value={name} onChange={(e) => setName(e.target.value)} />
            <label>البريد الالكتروني</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} />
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
                  left: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                }}
              >
                {showPass ? <HidePassIcon /> : <ShowPassIcon />}
              </span>
            </div>
            <label>الدور</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="admin">Admin</option>
              <option value="employee">Employee</option>
            </select>
          </form>
          <button className="buttonglobal bluebutton" onClick={handleAddUser}>
            إضافة
          </button>
          {success && <Success />}
        </div>
      </MainModal>
      {/* SHOW MODAL */}
      <MainModal
        isOpen={openShow}
        onClose={() => setOpenShow(false)}
        title="بيانات المستخدم"
      >
        {selectedUser && (
          <div className="userinfo">
            <p>
              <b>الاسم:</b> {selectedUser.name}
            </p>
            <p>
              <b>البريد:</b> {selectedUser.email}
            </p>
            <p>
              <b>الدور:</b> {selectedUser.role}
            </p>
            <p>
              <b>التاريخ:</b> {selectedUser.created_at}
            </p>
          </div>
        )}
      </MainModal>
      {/* EDIT MODAL */}
      <MainModal
        isOpen={openEdit}
        onClose={() => setOpenEdit(false)}
        title="تعديل مستخدم"
      >
        {selectedUser && (
          <>
            <form className="formcustmor formuser">
              <label>الاسم</label>
              <input
                value={selectedUser.name}
                onChange={(e) =>
                  setSelectedUser({ ...selectedUser, name: e.target.value })
                }
              />

              <label>البريد</label>
              <input
                value={selectedUser.email}
                onChange={(e) =>
                  setSelectedUser({ ...selectedUser, email: e.target.value })
                }
              />

              <label>الدور</label>
              <select
                value={selectedUser.role}
                onChange={(e) =>
                  setSelectedUser({ ...selectedUser, role: e.target.value })
                }
              >
                <option value="admin">Admin</option>
                <option value="employee">Employee</option>
              </select>
            </form>

            <button
              className="buttonglobal bluebutton"
              onClick={async () => {
                const formData = new FormData();
                formData.append("name", selectedUser.name);
                formData.append("email", selectedUser.email);
                formData.append("role", selectedUser.role);

                await updateUser(selectedUser.id, formData);
                fetchUsers();
                setOpenEdit(false);
              }}
            >
              حفظ التعديلات
            </button>
          </>
        )}
      </MainModal>
      {/* DELETE POPUP */}
      {openDelete && (
        <Delete
          isOpen={openDelete}
          onClose={() => setOpenDelete(false)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
};

export default User;
