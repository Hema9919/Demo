import "./css/Pages.css";
import { useState, useEffect } from "react";
import SideBar from "./../components/SideBar";
import NavNotification from "./../components/NavNotification";
import Targetnumbers from "./../components/Targetnumbers";
import Operations from "../components/Operations";
import Success from "../components/Subcomponents/Success";
import TableView from "../components/Subcomponents/TableView";
import MainModal from "../components/MainModelP";
import Delete from "./../components/Subcomponents/Delete";
import {
  ShopIcon,
  ClientsIcon,
  ClearIcon,
  Add,
  EyeeIcon,
  EdittIcon,
  DeleteIcon,
  formatDateTim,
  DetailsItems
} from "../components/icons/icons";
import Layout from "../components/Layout";
import SuccessEdite from "./../components/Subcomponents/SuccessEdite";
import { useNavigate } from "react-router-dom";

const CustomersSuppliers = () => {
  const [stats, setStats] = useState({
    total: 0,
    sort_types: {},
  });
  const targetData = [
    {
      icon: ShopIcon,
      title: "عدد العملاء والموردين",
      stats: [{ label: "العدد", value: stats.total }],
    },
    {
      icon: ShopIcon,
      title: "عدد الموردين",
      stats: [{ label: "العدد", value: stats.sort_types["مورد"] || 0 }],
    },
    {
      icon: ShopIcon,
      title: "عدد العملاء",
      stats: [{ label: "العدد", value: stats.sort_types["عميل"] || 0 }],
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
  const [successedit, setSuccessedit] = useState(false);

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
    address: "",
    phone: "",
    note: "",
    password: "",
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
        setClients(data.data); // الجدول
        setStats({
          total: data.total || 0,
          sort_types: data.sort_types || {},
        });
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

    // نشيل الباسورد لو فاضي
    const payload = { ...editForm };
    if (!payload.password) {
      delete payload.password;
    }

    try {
      const res = await fetch(
        `https://backendthree.mansourpack.com/api/client/update/${selectedUser.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (data.status) {
        fetchClients();
        setOpenEdit(false);
        setSelectedUser(null);
        setSuccessedit(true);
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
          className={`type-badge ${
            row.sort_type === "مورد" ? "supplier" : "customer"
          }`}
        >
          {value || "عميل"}
        </span>
      ),
    },
    { label: "العنوان", key: "address" },
    { label: "اسم المستخدم", key: "name_user" },
    {
      label: "عدد العمليات",
      key: "operations_count",
      render: (value, row) => row.sales_count + row.purchase_count,
    },
    {
      label: "تاريخ الإضافة",
      key: "created_at",
      render: (value) => formatDateTim(value),
    },
    {
      label: "كشف حساب",
      key: "created_at",
      render: (value) => (
        <span
          onClick={() => navigate("/statement")}
          style={{ cursor: "pointer" }}
          
        >
          <DetailsItems/>
        </span>
      ),
    },
  ];
  const navigate = useNavigate();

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
            name: details.name || "",
            address: details.address || "",
            phone: details.phone || "",
            note: details.note || "",
            password: "", // فاضي افتراضيًا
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
  const filteredClients = clients.filter((client) => {
    const matchesSearch =
      !search ||
      client.name?.toLowerCase().includes(search.toLowerCase()) ||
      client.name_user?.toLowerCase().includes(search.toLowerCase()) ||
      client.phone?.includes(search);

    const matchesType =
      !filterType ||
      (filterType === "customer" &&
        (client.sort_type === "عميل" || !client.sort_type)) ||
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
      <Layout />
      <Targetnumbers targets={targetData} />

      <Operations
        tableData={filteredClients.slice((page - 1) * limit, page * limit)}
        columns={columns}
        title="العملاء والموردين"
        icon={<ClientsIcon />}
        actions={
          <>
            {/* <input 
              type="text" 
              placeholder="بحث بالاسم أو المستخدم" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ marginLeft: "10px" }}
            /> */}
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
        tableId="table-to-print"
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
              <h6 className="titleform">
                معلومات {userType === "customer" ? "العميل" : "المورد"}
              </h6>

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

              {/* <label>اسم المستخدم</label>
              <input
                type="text"
                name="name_user"
                value={form.name_user}
                onChange={handleChange}
                required
              /> */}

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
      </MainModal>
      {success && <Success />}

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
              <div className="htitle">معلومات رئيسية</div>
              <label>
                <strong>الاسم:</strong>
                {selectedUser.name}
              </label>
              <label>
                <strong>النوع:</strong> {selectedUser.sort_type || "عميل"}
              </label>
              <label>
                <strong>الهاتف:</strong> {selectedUser.phone}
              </label>
              <label>
                <strong>العنوان:</strong> {selectedUser.address}
              </label>
              <label>
                <strong>اسم المستخدم:</strong> {selectedUser.name_user}
              </label>
              <label>
                <strong>تاريخ الإضافة:</strong>{" "}
                {formatDateTim(selectedUser.created_at)}
              </label>
            </div>

            <div className="detail-section">
              <div className="htitle">الإحصائيات</div>
              <label>
                <strong>عدد المبيعات:</strong> {selectedUser.sales_count || 0}
              </label>
              <label>
                <strong>إجمالي المبيعات:</strong>{" "}
                {selectedUser.sales_total || 0}
              </label>
              <label>
                <strong>عدد المشتريات:</strong>{" "}
                {selectedUser.purchase_count || 0}
              </label>
              <label>
                <strong>إجمالي المشتريات:</strong>{" "}
                {selectedUser.purchase_total || 0}
              </label>
              <label>
                <strong>إجمالي العمليات:</strong>{" "}
                {(selectedUser.sales_count || 0) +
                  (selectedUser.purchase_count || 0)}
              </label>
            </div>

            {selectedUser.has_debt && (
              <div className="detail-section">
                <h6>الديون</h6>
                <p>
                  <strong>إجمالي المتبقي:</strong>{" "}
                  {selectedUser.total_remaining_debt || 0}
                </p>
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

                <label>رقم الهاتف</label>
                <input
                  type="text"
                  name="phone"
                  value={editForm.phone}
                  onChange={handleEditChange}
                  required
                />

                <label>العنوان</label>
                <input
                  type="text"
                  name="address"
                  value={editForm.address}
                  onChange={handleEditChange}
                />

                <label>ملاحظات</label>
                <input
                  type="text"
                  name="note"
                  value={editForm.note}
                  onChange={handleEditChange}
                />

                <label>كلمة المرور</label>
                <input
                  type="password"
                  name="password"
                  value={editForm.password}
                  onChange={handleEditChange}
                  placeholder="اتركها فارغة لو مش عايز تغيرها"
                />
              </div>
            </form>

            <button className="buttonglobal bluebutton" onClick={handleUpdate}>
              حفظ التعديلات
            </button>
          </div>
        )}
      </MainModal>
      {successedit && <SuccessEdite />}

      {/* Delete Confirmation Modal */}
      {/* <MainModal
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
              <button className="buttonglobal redbutton" onClick={handleDelete}>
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
      </MainModal> */}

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

export default CustomersSuppliers;
