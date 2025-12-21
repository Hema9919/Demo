// 

import "./css/Pages.css";
import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import Operations from "../components/Operations";
import {
  ClearIcon,
  Add,
  NetworksIcon,
  formatDateTim,
  DeleteIcon,
  EditIcon,
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
import TableView from "./../components/Subcomponents/TableView";
import Delete from "./../components/Subcomponents/Delete";
import Success from "./../components/Subcomponents/Success";

const CachPage = () => {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 10;
  const [openDelete, setOpenDelete] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // البيانات
  const [alerts, setAlerts] = useState([]);
  const [clients, setClients] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  
  // حالة الفلاتر
  const [filters, setFilters] = useState({
    client: "",
    status: "",
    due_date: "",
  });
  
  // حالة البيانات المصفاة
  const [filteredAlerts, setFilteredAlerts] = useState([]);

  // فورم الشيك
  const [checkForm, setCheckForm] = useState({
    amount: "",
    check_type: "incoming",
    due_date: "",
    invoice_id: "",
    client_id: "",
  });

  const token = localStorage.getItem("token");

  // جلب التنبيهات
  const fetchAlerts = async () => {
    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/notification/indexAlart",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.ok) {
        const result = await response.json();
        if (result.status) {
          const alertsData = result.data || [];
          setAlerts(alertsData);
          setFilteredAlerts(alertsData); // تهيئة البيانات المصفاة
        }
      }
    } catch (error) {
      console.error("Error fetching alerts:", error);
    }
  };

  // جلب العملاء
  const fetchClients = async () => {
    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/client/index",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.ok) {
        const result = await response.json();
        if (result.status) {
          setClients(result.data || []);
        }
      }
    } catch (error) {
      console.error("Error fetching clients:", error);
    }
  };

  // جلب البيانات عند تحميل الصفحة
  useEffect(() => {
    fetchAlerts();
    fetchClients();
  }, []);

  // تطبيق الفلاتر على البيانات
  useEffect(() => {
    let filtered = [...alerts];
    
    // فلترة حسب العميل
    if (filters.client) {
      filtered = filtered.filter(item => 
        item.client?.name?.toLowerCase().includes(filters.client.toLowerCase())
      );
    }
    
    // فلترة حسب الحالة
    if (filters.status) {
      filtered = filtered.filter(item => {
        if (filters.status === "due") {
          return item.status === "due";
        } else if (filters.status === "pending") {
          return item.status === "pending";
        }
        return true;
      });
    }
    
    // فلترة حسب تاريخ الاستحقاق
    if (filters.due_date) {
      filtered = filtered.filter(item => {
        const itemDate = new Date(item.due_date).toISOString().split('T')[0];
        return itemDate === filters.due_date;
      });
    }
    
    setFilteredAlerts(filtered);
    setPage(1); // العودة للصفحة الأولى بعد التصفية
  }, [filters, alerts]);

  // معالجة تغيير الفلاتر
  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  // مسح جميع الفلاتر
  const clearFilters = () => {
    setFilters({
      client: "",
      status: "",
      due_date: "",
    });
  };

  // إضافة شيك جديد
  const handleAddCheck = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = selectedItem
        ? `https://backendthree.mansourpack.com/api/notification/updateAlart/${selectedItem.id}`
        : "https://backendthree.mansourpack.com/api/notification/storeAlart";

      const method = selectedItem ? "POST" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(checkForm),
      });

      if (response.ok) {
        const result = await response.json();
        if (result.status) {
          setSuccess(true);
          setOpen(false);
          setCheckForm({
            amount: "",
            check_type: "incoming",
            due_date: "",
            invoice_id: "",
            client_id: "",
          });
          setSelectedItem(null);
          fetchAlerts();
        }
      }
    } catch (error) {
      console.error("Error adding/updating check:", error);
    } finally {
      setLoading(false);
    }
  };

  // حذف شيك
  const handleDelete = async () => {
    if (!selectedItem) return;
    setLoading(true);

    try {
      const response = await fetch(
        `https://backendthree.mansourpack.com/api/notification/destroyAlart/${selectedItem.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.ok) {
        const result = await response.json();
        if (result.status) {
          // setSuccess(true);
          setOpenDelete(false);
          setSelectedItem(null);
          fetchAlerts();
        }
      }
    } catch (error) {
      console.error("Error deleting alert:", error);
    } finally {
      setLoading(false);
    }
  };

  // فتح فورم التعديل
  const handleEdit = (item) => {
    setSelectedItem(item);
    setCheckForm({
      amount: item.amount,
      check_type: item.check_type,
      due_date: item.due_date.split("T")[0],
      invoice_id: item.invoice_id || "",
      client_id: item.client_id.toString(),
    });
    setOpen(true);
  };

  // فتح فورم الإضافة
  const handleOpenAdd = () => {
    setSelectedItem(null);
    setCheckForm({
      amount: "",
      check_type: "incoming",
      due_date: "",
      invoice_id: "",
      client_id: "",
    });
    setOpen(true);
  };

  // إعداد أعمدة الجدول
  const companyDebtsColumns = [
    { label: "#", key: "index" },
    { label: "القيمة", key: "amount" },
    { 
      label: "نوع الشيك", 
      key: "check_type",
      render: (value) => value === "incoming" ? "وارد" : "صادر"
    },
    {
      label: "تاريخ الاستحقاق",
      key: "due_date",
      render: (value) => formatDateTim(value),
    },
    { 
      label: "الأيام المتبقية", 
      key: "remaining_days",
      render: (value) => `${value} يوم`
    },
    { 
      label: "الحالة", 
      key: "status",
      render: (value) => value === "due" ? "تم التنبيه" : "لما يتم التنبيه"
    },
    { 
      label: "اسم العميل", 
      key: "client.name" 
    },
  ];

  // إعداد الإجراءات
  const rulesActions = [
    (row) => (
      <span
        onClick={() => {
          handleEdit(row);
        }}
        style={{ cursor: "pointer", color: "#4CAF50", marginLeft: "10px" }}
      >
        <EditIcon />
      </span>
    ),
    (row) => (
      <span
        onClick={() => {
          setSelectedItem(row);
          setOpenDelete(true);
        }}
        style={{ cursor: "pointer", color: "red" }}
      >
        <DeleteIcon />
      </span>
    ),
  ];

  // تحضير البيانات مع index
  const alertsData = filteredAlerts.map((item, index) => ({
    index: index + 1,
    ...item,
    "client.name": item.client?.name || "غير محدد",
  }));

  return (
    <div>
      <Layout />
      <Operations
        title="قائمة تنبيهات الشيكات"
        icon={<NetworksIcon />}
        actions={
          <>
            <button
              className="buttonglobal bluebutton"
              onClick={handleOpenAdd}
            >
              إضافة جديد
            </button>
          </>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label htmlFor="client">العميل</label>
                <input 
                  type="text" 
                  placeholder="ابحث باسم العميل"
                  value={filters.client}
                  onChange={(e) => handleFilterChange("client", e.target.value)}
                />
              </div>
              <div className="filter">
                <label htmlFor="status">الحالة</label>
                <select 
                  value={filters.status}
                  onChange={(e) => handleFilterChange("status", e.target.value)}
                >
                  <option value="">الكل</option>
                  <option value="due">تم التنبيه</option>
                  <option value="pending">لما يتم التنبيه</option>
                </select>
              </div>
              <div className="filter">
                <label htmlFor="due_date">تاريخ الاستحقاق</label>
                <input 
                  type="date" 
                  value={filters.due_date}
                  onChange={(e) => handleFilterChange("due_date", e.target.value)}
                />
              </div>
            </div>
            <div className="SC">
              <button
                style={{ backgroundColor: "#62b7e5" }}
                className="operabut"
                onClick={clearFilters}
              >
                <ClearIcon />
              </button>
            </div>
          </div>
        }
      />

      {/* فورم إضافة/تعديل شيك */}
      <MainModal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setSelectedItem(null);
          setCheckForm({
            amount: "",
            check_type: "incoming",
            due_date: "",
            invoice_id: "",
            client_id: "",
          });
        }}
        title={selectedItem ? "تعديل الشيك" : "إضافة شيك جديد"}
        icon={<Add />}
      >
        <div>
          <form className="formcustmor full flexrow flexcol" onSubmit={handleAddCheck}>
            <div className="flexcol">
              <label htmlFor="">القيمة</label>
              <input 
                type="number" 
                step="0.01"
                value={checkForm.amount}
                onChange={(e) => setCheckForm({...checkForm, amount: e.target.value})}
                required
              />
            </div>
            <div className="flexcol">
              <label htmlFor="">نوع الشيك</label>
              <select 
                value={checkForm.check_type}
                onChange={(e) => setCheckForm({...checkForm, check_type: e.target.value})}
                required
              >
                <option value="incoming">وارد</option>
                <option value="outgoing">صادر</option>
              </select>
            </div>
            <div className="flexcol">
              <label htmlFor="">تاريخ الاستحقاق</label>
              <input 
                type="date" 
                value={checkForm.due_date}
                onChange={(e) => setCheckForm({...checkForm, due_date: e.target.value})}
                required
              />
            </div>
            <div className="flexcol">
              <label htmlFor="">رقم الفاتورة</label>
              <input 
                type="number" 
                value={checkForm.invoice_id}
                onChange={(e) => setCheckForm({...checkForm, invoice_id: e.target.value})}
              />
            </div>
            <div className="flexcol">
              <label htmlFor="">اسم العميل</label>
              <select 
                value={checkForm.client_id}
                onChange={(e) => setCheckForm({...checkForm, client_id: e.target.value})}
                required
              >
                <option value="">اختر العميل</option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="save">
              <button 
                className="buttonglobal bluebutton" 
                type="submit"
                disabled={loading}
              >
                {loading ? "جاري الحفظ..." : selectedItem ? "تعديل" : "اضافة"}
              </button>
            </div>
          </form>
        </div>
      </MainModal>

      <TableView
        tableId="table-to-print"
        columns={companyDebtsColumns}
        data={alertsData.slice((page - 1) * limit, page * limit)}
        page={page}
        total={alertsData.length}
        limit={limit}
        onPageChange={(p) => setPage(p)}
        actions={rulesActions}
      />

      {/* DELETE POPUP */}
      {openDelete && (
        <Delete
          isOpen={openDelete}
          onClose={() => setOpenDelete(false)}
          onConfirm={handleDelete}
        />
      )}

      {/* Success Popup */}
      {success && <Success />}
    </div>
  );
};

export default CachPage;