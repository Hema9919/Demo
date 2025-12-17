// import "./css/Pages.css";
// import { useState } from "react";
// import SideBar from "./../components/SideBar";
// import NavNotification from "./../components/NavNotification";
// import Targetnumbers from "./../components/Targetnumbers";
// import Operations from "../components/Operations";
// import Success from "../components/Subcomponents/Success";

// import {
//   ShopIcon,
//   ClientsIcon,
//   ClearIcon,
//   Add,
// } from "../components/icons/icons";
// /*MainModel*/
// import MainModal from "../components/MainModelP";
// const CustomersSuppliers = () => {
//   const targetData = [
//     {
//       icon: ShopIcon,
//       title: "اجمالي العملاء والموردين",
//       number: 45582,
//       change: 12.5,
//       isIncrease: true,
//     },
//     {
//       icon: ShopIcon,
//       title: "اجمالي العملاء",
//       number: 12345,
//       change: 5.2,
//       isIncrease: false,
//     },
//     {
//       icon: ShopIcon,
//       title: "اجمالي الموردين",
//       number: 67890,
//       change: 8.7,
//       isIncrease: true,
//     },
//   ];
//   const [open, setOpen] = useState(false);
//   const token = localStorage.getItem("token");

//   const [userType, setUserType] = useState("customer"); // 'customer' أو 'supplier'
//   const [success, setSuccess] = useState(false);

//   {
//     /* فورم العميل */
//   }
//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     address: "",
//     note: "",
//     name_user: "",
//     password: "",
//     sort_type: "عميل", // دايماً عميل زي ما قلت
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async () => {
//     try {
//       const res = await fetch(
//         "https://backendthree.mansourpack.com/api/client/register",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`, // ← هنا خط التوكن
//           },

//           body: JSON.stringify(form),
//         }
//       );

//       const data = await res.json();
//       console.log(data);
//       setSuccess(true);
//       setForm({
//         name: "",
//         phone: "",
//         address: "",
//         note: "",
//         name_user: "",
//         password: "",
//         sort_type: "عميل",
//       });
//       setTimeout(() => setSuccess(false), 3000);
//     } catch (error) {
//       console.error(error);
//       alert("حدث خطأ أثناء الإضافة");
//     }
//   };

//   return (
//     <div>
//       <SideBar />
//       <NavNotification />
//       <Targetnumbers targets={targetData} />
//       <Operations
//         title="العملاء والموردين"
//         icon={<ClientsIcon />}
//         actions={
//           <>
//             {/* <input type="text" placeholder="بحث" /> */}
//             <button
//               className="buttonglobal bluebutton"
//               onClick={() => setOpen(true)}
//             >
//               إضافة جديد
//             </button>
//           </>
//         }
//         filters={
//           <div className="bodyoperation">
//             <div className="filters">
//               <div className="filter">
//                 <label htmlFor="">رقم العملية</label>
//                 <input type="text" placeholder="ابحث" />
//               </div>
//               <div className="filter">
//                 {" "}
//                 <label htmlFor="">المورد</label>
//                 <input type="text" placeholder="ابحث" />
//               </div>
//               <div className="filter">
//                 {" "}
//                 <label htmlFor="">الصنف</label>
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
//                 style={{ backgroundColor: "#62b7e5" }}
//                 className="operabut"
//               >
//                 <ClearIcon />
//               </button>
//             </div>
//           </div>
//         }
//       />

//       <MainModal
//         isOpen={open}
//         onClose={() => setOpen(false)}
//         title="إضافة عميل جديد"
//         icon={<Add />}
//       >
//         <div className="choose borderdiv">
//           <p>نوع المستخدم</p>
//           <div className="check">
//             <label className="custom-radio">
//               <input
//                 type="radio"
//                 name="payment"
//                 value="customer"
//                 checked={userType === "customer"}
//                 onChange={() => setUserType("customer")}
//               />
//               <span className="circle"></span>
//               عميل
//             </label>
//             <label className="custom-radio">
//               <input
//                 type="radio"
//                 name="payment"
//                 value="supplier"
//                 checked={userType === "supplier"}
//                 onChange={() => setUserType("supplier")}
//               />
//               <span className="circle"></span>
//               مورد
//             </label>
//           </div>
//         </div>
//         {/* فورم العميل */}
//         {userType === "customer" && (
//           <div>
//             <form className="formcustmor" onSubmit={(e) => e.preventDefault()}>
//               <div className="borderdiv">
//                 <h6 className="titleform">معلومات العميل</h6>

//                 <label>الاسم</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={form.name}
//                   onChange={handleChange}
//                 />

//                 <label>رقم الهاتف</label>
//                 <input
//                   type="text"
//                   name="phone"
//                   value={form.phone}
//                   onChange={handleChange}
//                 />

//                 <label>العنوان</label>
//                 <input
//                   type="text"
//                   name="address"
//                   value={form.address}
//                   onChange={handleChange}
//                 />

//                 <label>ملاحظات</label>
//                 <input
//                   type="text"
//                   name="note"
//                   value={form.note}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div className="borderdiv">
//                 <h6 className="titleform">معلومات الحساب</h6>

//                 <label>اسم المستخدم</label>
//                 <input
//                   type="text"
//                   name="name_user"
//                   value={form.name_user}
//                   onChange={handleChange}
//                 />

//                 <label>كلمة المرور</label>
//                 <input
//                   type="password"
//                   name="password"
//                   value={form.password}
//                   onChange={handleChange}
//                 />
//               </div>
//             </form>
//             <button className="buttonglobal bluebutton" onClick={handleSubmit}>
//               اضافة
//             </button>{" "}
//           </div>
//         )}
//         {success && <Success />}

//         {/* فورم المورد */}
//         {userType === "supplier" && (
//           <div>
//             <form action="">
//               <div className="formcustmor">
//                 <div className="borderdiv">
//                   <h6 className="titleform">معلومات المورد</h6>
//                   <label htmlFor="">الاسم</label>
//                   <input type="text" />
//                   <label htmlFor="">رقم الهاتف</label>
//                   <input type="text" />
//                   <label htmlFor="">العنوان</label>
//                   <input type="text" />
//                   <label htmlFor="">ملاحظات</label>
//                   <input type="text" />
//                 </div>
//                 <div className="borderdiv">
//                   <h6 className="titleform">معلومات الحساب</h6>
//                   <label htmlFor="">اسم المستخدم</label>
//                   <input type="text" />
              
//                   <label htmlFor="">كلمة المرور</label>
//                   <input type="text" />
//                 </div>
//               </div>

//               {/* <form action="" className="borderdiv">
//                 <div>
//                   <h6 className="titleform">تفاصيل التوريد</h6>
//                   <label htmlFor="">الصنف</label>
//                   <input type="text" />
//                   <label htmlFor="">الوصف</label>
//                   <input type="text" />
//                   <label htmlFor="">النوع</label>
//                   <input type="text" />
//                   <label htmlFor="">الوزن</label>
//                   <input type="text" />
//                 </div>
//                 <button
//                   className="buttonglobal bluebutton"
//                   style={{ marginTop: "10px" }}
//                 >
//                   اضافة مادة جديدة
//                 </button>
//               </form> */}
//             </form>
//             <button className="buttonglobal bluebutton">اضافة</button>
//           </div>
//         )}
//       </MainModal>
//     </div>
//   );
// };

// export default CustomersSuppliers;

import "./css/Pages.css";
import { useState, useEffect } from "react";
import SideBar from "./../components/SideBar";
import NavNotification from "./../components/NavNotification";
import Targetnumbers from "./../components/Targetnumbers";
import Operations from "../components/Operations";
import Success from "../components/Subcomponents/Success";
import TableView from "../components/Subcomponents/TableView";
import MainModal from "../components/MainModelP";
import {
  ShopIcon,
  ClientsIcon,
  ClearIcon,
  Add,
  EyeeIcon,
  EdittIcon,
  DeleteIcon,
} from "../components/icons/icons";

const CustomersSuppliers = () => {
  const targetData = [
    {
      icon: ShopIcon,
      title: "اجمالي العملاء والموردين",
      number: 45582,
      change: 12.5,
      isIncrease: true,
    },
    {
      icon: ShopIcon,
      title: "اجمالي العملاء",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
    {
      icon: ShopIcon,
      title: "اجمالي الموردين",
      number: 67890,
      change: 8.7,
      isIncrease: true,
    },
  ];

  const [open, setOpen] = useState(false);
  const [openShow, setOpenShow] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const token = localStorage.getItem("token");
  const [userType, setUserType] = useState("customer");
  const [success, setSuccess] = useState(false);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("");

  // Form states
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
    name_user: "",
    password: "",
    sort_type: "عميل",
  });

  const [editForm, setEditForm] = useState({
    name: "",
    type: "",
    address: "",
    name_user: "",
  });

  // Fetch all clients/suppliers
  const fetchClients = async () => {
    try {
      const res = await fetch(
        "https://backendthree.mansourpack.com/api/client/index",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await res.json();
      if (data.status) {
        setClients(data.data);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching clients:", error);
      setLoading(false);
    }
  };

  // Fetch single user details
  const fetchUserDetails = async (id) => {
    try {
      const res = await fetch(
        `https://backendthree.mansourpack.com/api/client/show/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await res.json();
      if (data.status) {
        return data.data;
      }
      return null;
    } catch (error) {
      console.error("Error fetching user details:", error);
      return null;
    }
  };

  // Delete user
  const handleDelete = async () => {
    if (!selectedUser) return;
    
    try {
      const res = await fetch(
        `https://backendthree.mansourpack.com/api/client/destroy/${selectedUser.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await res.json();
      if (data.status) {
        fetchClients();
        setOpenDelete(false);
        setSelectedUser(null);
        alert("تم الحذف بنجاح");
      } else {
        alert("فشل في الحذف");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("حدث خطأ أثناء الحذف");
    }
  };

  // Update user
  const handleUpdate = async () => {
    if (!selectedUser) return;
    
    try {
      const res = await fetch(
        `https://backendthree.mansourpack.com/api/client/update/${selectedUser.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(editForm),
        }
      );
      const data = await res.json();
      if (data.status) {
        fetchClients();
        setOpenEdit(false);
        setSelectedUser(null);
        alert("تم التحديث بنجاح");
      } else {
        alert("فشل في التحديث");
      }
    } catch (error) {
      console.error("Error updating user:", error);
      alert("حدث خطأ أثناء التحديث");
    }
  };

  // Handle form change for add
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle edit form change
  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  // Handle submit for add
  const handleSubmit = async () => {
    const sortType = userType === "customer" ? "عميل" : "مورد";
    const formData = { ...form, sort_type: sortType };

    try {
      const res = await fetch(
        "https://backendthree.mansourpack.com/api/client/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();
      console.log(data);
      if (data.status) {
        setSuccess(true);
        setForm({
          name: "",
          phone: "",
          address: "",
          note: "",
          name_user: "",
          password: "",
          sort_type: "عميل",
        });
        fetchClients();
        setTimeout(() => {
          setSuccess(false);
          setOpen(false);
        }, 2000);
      } else {
        alert("حدث خطأ أثناء الإضافة");
      }
    } catch (error) {
      console.error(error);
      alert("حدث خطأ أثناء الإضافة");
    }
  };

  // Table columns
  const columns = [
    { label: "#", key: "index" },
    { label: "الاسم", key: "name" },
    { 
      label: "النوع", 
      key: "sort_type",
      render: (value, row) => (
        <span 
          className={`type-badge ${row.sort_type === "مورد" ? "supplier" : "customer"}`}
        >
          {value || "عميل"}
        </span>
      )
    },
    { label: "العنوان", key: "address" },
    { label: "اسم المستخدم", key: "name_user" },
    { 
      label: "عدد العمليات", 
      key: "operations_count",
      render: (value, row) => row.sales_count + row.purchase_count
    },
    { 
      label: "تاريخ الإضافة", 
      key: "created_at",
      render: (value) => new Date(value).toLocaleDateString("ar-EG")
    },
  ];

  // Table actions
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
          setEditForm({
            name: details.name,
            type: details.type || "client",
            address: details.address,
            name_user: details.name_user,
          });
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

  // Filter data based on search and type
  const filteredClients = clients.filter(client => {
    const matchesSearch = !search || 
      client.name?.toLowerCase().includes(search.toLowerCase()) ||
      client.name_user?.toLowerCase().includes(search.toLowerCase()) ||
      client.phone?.includes(search);
    
    const matchesType = !filterType || 
      (filterType === "customer" && (client.sort_type === "عميل" || !client.sort_type)) ||
      (filterType === "supplier" && client.sort_type === "مورد");
    
    return matchesSearch && matchesType;
  });

  useEffect(() => {
    fetchClients();
  }, []);

  // CSS styles for badges
  const style = `
    .type-badge {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: bold;
    }
    .type-badge.customer {
      background-color: #e3f2fd;
      color: #1976d2;
    }
    .type-badge.supplier {
      background-color: #e8f5e9;
      color: #2e7d32;
    }
  `;

  return (
    <div>
      <style>{style}</style>
      <SideBar />
      <NavNotification />
      <Targetnumbers targets={targetData} />
      
      <Operations
        title="العملاء والموردين"
        icon={<ClientsIcon />}
        actions={
          <>
            <input 
              type="text" 
              placeholder="بحث بالاسم أو المستخدم" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ marginLeft: "10px" }}
            />
            <button
              className="buttonglobal bluebutton"
              onClick={() => setOpen(true)}
            >
              إضافة جديد
            </button>
          </>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label htmlFor="">نوع المستخدم</label>
                <select 
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  <option value="">الكل</option>
                  <option value="customer">عميل</option>
                  <option value="supplier">مورد</option>
                </select>
              </div>
              <div className="filter">
                <label htmlFor="">الاسم</label>
                <input 
                  type="text" 
                  placeholder="ابحث" 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="SC">
              <button
                style={{ backgroundColor: "#62b7e5" }}
                className="operabut"
                onClick={() => {
                  setSearch("");
                  setFilterType("");
                }}
              >
                <ClearIcon />
              </button>
            </div>
          </div>
        }
      />

      {/* Main Table */}
      <TableView
        tableId="clients-table"
        columns={columns}
        data={filteredClients.slice((page - 1) * limit, page * limit)}
        page={page}
        total={filteredClients.length}
        limit={limit}
        onPageChange={setPage}
        actions={actions}
        loading={loading}
      />

      {/* Add Modal */}
      <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="إضافة عميل جديد"
        icon={<Add />}
      >
        <div className="choose borderdiv">
          <p>نوع المستخدم</p>
          <div className="check">
            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="customer"
                checked={userType === "customer"}
                onChange={() => setUserType("customer")}
              />
              <span className="circle"></span>
              عميل
            </label>
            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="supplier"
                checked={userType === "supplier"}
                onChange={() => setUserType("supplier")}
              />
              <span className="circle"></span>
              مورد
            </label>
          </div>
        </div>
        
        {/* Customer/Supplier Form */}
        <div>
          <form className="formcustmor" onSubmit={(e) => e.preventDefault()}>
            <div className="borderdiv">
              <h6 className="titleform">معلومات {userType === "customer" ? "العميل" : "المورد"}</h6>

              <label>الاسم</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label>رقم الهاتف</label>
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <label>العنوان</label>
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
              />

              <label>ملاحظات</label>
              <input
                type="text"
                name="note"
                value={form.note}
                onChange={handleChange}
              />
            </div>

            <div className="borderdiv">
              <h6 className="titleform">معلومات الحساب</h6>

              <label>اسم المستخدم</label>
              <input
                type="text"
                name="name_user"
                value={form.name_user}
                onChange={handleChange}
                required
              />

              <label>كلمة المرور</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
          </form>
          <button className="buttonglobal bluebutton" onClick={handleSubmit}>
            اضافة
          </button>
        </div>
        {success && <Success message="تمت الإضافة بنجاح" />}
      </MainModal>

      {/* Show Details Modal */}
      <MainModal
        isOpen={openShow}
        onClose={() => {
          setOpenShow(false);
          setSelectedUser(null);
        }}
        title="تفاصيل المستخدم"
        icon={<EyeeIcon />}
      >
        {selectedUser && (
          <div className="user-details">
            <div className="detail-section">
              <h6>معلومات أساسية</h6>
              <p><strong>الاسم:</strong> {selectedUser.name}</p>
              <p><strong>النوع:</strong> {selectedUser.sort_type || "عميل"}</p>
              <p><strong>الهاتف:</strong> {selectedUser.phone}</p>
              <p><strong>العنوان:</strong> {selectedUser.address}</p>
              <p><strong>اسم المستخدم:</strong> {selectedUser.name_user}</p>
              <p><strong>تاريخ الإضافة:</strong> {new Date(selectedUser.created_at).toLocaleDateString("ar-EG")}</p>
            </div>
            
            <div className="detail-section">
              <h6>الإحصائيات</h6>
              <p><strong>عدد المبيعات:</strong> {selectedUser.sales_count || 0}</p>
              <p><strong>إجمالي المبيعات:</strong> {selectedUser.sales_total || 0}</p>
              <p><strong>عدد المشتريات:</strong> {selectedUser.purchase_count || 0}</p>
              <p><strong>إجمالي المشتريات:</strong> {selectedUser.purchase_total || 0}</p>
              <p><strong>إجمالي العمليات:</strong> {(selectedUser.sales_count || 0) + (selectedUser.purchase_count || 0)}</p>
            </div>
            
            {selectedUser.has_debt && (
              <div className="detail-section">
                <h6>الديون</h6>
                <p><strong>إجمالي المتبقي:</strong> {selectedUser.total_remaining_debt || 0}</p>
              </div>
            )}
          </div>
        )}
      </MainModal>

      {/* Edit Modal */}
      <MainModal
        isOpen={openEdit}
        onClose={() => {
          setOpenEdit(false);
          setSelectedUser(null);
        }}
        title="تعديل المستخدم"
        icon={<EdittIcon />}
      >
        {selectedUser && (
          <div>
            <form className="formcustmor" onSubmit={(e) => e.preventDefault()}>
              <div className="borderdiv">
                <h6 className="titleform">معلومات التعديل</h6>

                <label>الاسم</label>
                <input
                  type="text"
                  name="name"
                  value={editForm.name}
                  onChange={handleEditChange}
                  required
                />

                <label>النوع</label>
                <select
                  name="type"
                  value={editForm.type}
                  onChange={handleEditChange}
                >
                  <option value="client">عميل</option>
                  <option value="supplier">مورد</option>
                </select>

                <label>العنوان</label>
                <input
                  type="text"
                  name="address"
                  value={editForm.address}
                  onChange={handleEditChange}
                />

                <label>اسم المستخدم</label>
                <input
                  type="text"
                  name="name_user"
                  value={editForm.name_user}
                  onChange={handleEditChange}
                  required
                />
              </div>
            </form>
            <button className="buttonglobal bluebutton" onClick={handleUpdate}>
              حفظ التعديلات
            </button>
          </div>
        )}
      </MainModal>

      {/* Delete Confirmation Modal */}
      <MainModal
        isOpen={openDelete}
        onClose={() => {
          setOpenDelete(false);
          setSelectedUser(null);
        }}
        title="تأكيد الحذف"
        icon={<DeleteIcon />}
      >
        {selectedUser && (
          <div>
            <p>هل أنت متأكد من حذف {selectedUser.name}؟</p>
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button 
                className="buttonglobal redbutton"
                onClick={handleDelete}
              >
                نعم، احذف
              </button>
              <button 
                className="buttonglobal graybutton"
                onClick={() => {
                  setOpenDelete(false);
                  setSelectedUser(null);
                }}
              >
                إلغاء
              </button>
            </div>
          </div>
        )}
      </MainModal>
    </div>
  );
};

export default CustomersSuppliers;
