import "../css/HR.css";
import SideBarHR from "../components/SideBarHR";
import NavNotification from "./../../components/NavNotification";
import Operations from "./../../components/Operations";
import {
  ClientsIcon,
  ClearIcon,
  EyeeIcon,
  EdittIcon,
  DeleteIcon,
  Add,
} from "../../components/icons/icons";
import TableView from "./../../components/Subcomponents/TableView";
import { useState, useEffect, useRef } from "react";
import MainModal from "./../../components/MainModelP";
import Success from "./../../components/Subcomponents/Success";
import Delete from "./../../components/Subcomponents/Delete";
import SuccessEdite from "../../components/Subcomponents/SuccessEdite";
import EmployeesCard from './../components/EmployeesCard';

const EmployeesHR = () => {
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [shifts, setShifts] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 10;

  // refs للصور
  const personalImageRef = useRef(null);
  const idCardImageRef = useRef(null);
  const editPersonalImageRef = useRef(null);
  const editIdCardImageRef = useRef(null);

  // فلاتر البحث
  const [filters, setFilters] = useState({
    gender: "",
    department: "",
    job_title: "",
    start_date: "",
    search: "",
  });

  // بيانات الفورم للإضافة
  const [formData, setFormData] = useState({
    name: "",
    national_id: "",
    gender: "male",
    phone: "",
    job_title: "",
    role: "employee",
    department: "",
    work_days: 22,
    salary_type: "monthly",
    salary: "",
    start_date: "",
    birth_date: "",
    governorate: "",
    id_card_image: null,
    personal_image: null,
    password: "",
    shift_id: "",
    retirement_years_left: 20,
    qr_token: "",
  });

  // بيانات الفورم للتعديل
  const [editFormData, setEditFormData] = useState({
    name: "",
    national_id: "",
    gender: "male",
    phone: "",
    job_title: "",
    role: "employee",
    department: "",
    work_days: 22,
    salary_type: "monthly",
    salary: "",
    start_date: "",
    birth_date: "",
    governorate: "",
    id_card_image: null,
    personal_image: null,
    password: "",
    shift_id: "",
    retirement_years_left: 20,
    qr_token: "",
  });

  // معاينة الصور للإضافة
  const [previews, setPreviews] = useState({
    personal_image: null,
    id_card_image: null,
  });

  // معاينة الصور للتعديل
  const [editPreviews, setEditPreviews] = useState({
    personal_image: null,
    id_card_image: null,
  });

  // بيانات الموظف للعرض
  const [employeeDetails, setEmployeeDetails] = useState(null);

  // دالة لعرض الرسائل
  const showMessage = (message, type = "success") => {
    if (type === "success") {
      alert(`✅ ${message}`);
    } else {
      alert(`❌ ${message}`);
    }
  };

  // جلب بيانات الموظفين
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/employee/index",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (data.status) {
        setEmployees(data.data);
        setFilteredItems(data.data);
      } else {
        showMessage("حدث خطأ في جلب بيانات الموظفين", "error");
      }
    } catch (error) {
      console.error("Error fetching employees:", error);
      showMessage("حدث خطأ في جلب بيانات الموظفين", "error");
    } finally {
      setLoading(false);
    }
  };

  // جلب بيانات الورديات
  const fetchShifts = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/hr/indexShift",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (data.status) {
        setShifts(data.data);
      }
    } catch (error) {
      console.error("Error fetching shifts:", error);
    }
  };

  // عند تحميل الصفحة
  useEffect(() => {
    fetchEmployees();
    fetchShifts();
  }, []);

  // تطبيق الفلاتر
  useEffect(() => {
    applyFilters();
  }, [filters, employees]);

  // دالة تطبيق الفلاتر
  const applyFilters = () => {
    let filtered = [...employees];

    if (filters.gender) {
      filtered = filtered.filter((emp) => emp.gender === filters.gender);
    }

    if (filters.department) {
      filtered = filtered.filter(
        (emp) =>
          emp.department &&
          emp.department
            .toLowerCase()
            .includes(filters.department.toLowerCase())
      );
    }

    if (filters.job_title) {
      filtered = filtered.filter(
        (emp) =>
          emp.job_title &&
          emp.job_title.toLowerCase().includes(filters.job_title.toLowerCase())
      );
    }

    if (filters.start_date) {
      filtered = filtered.filter(
        (emp) => emp.start_date && emp.start_date.startsWith(filters.start_date)
      );
    }

    if (filters.search) {
      filtered = filtered.filter(
        (emp) =>
          (emp.name &&
            emp.name.toLowerCase().includes(filters.search.toLowerCase())) ||
          (emp.national_id && emp.national_id.includes(filters.search)) ||
          (emp.phone && emp.phone.includes(filters.search))
      );
    }

    setFilteredItems(filtered);
    setPage(1);
  };

  // تغيير الفلاتر
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value,
    });
  };

  // مسح الفلاتر
  const clearFilters = () => {
    setFilters({
      gender: "",
      department: "",
      job_title: "",
      start_date: "",
      search: "",
    });
  };

  // تغيير بيانات الفورم للإضافة
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // تغيير بيانات الفورم للتعديل
  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData({
      ...editFormData,
      [name]: value,
    });
  };

  // تغيير الصور مع عرض المعاينة للإضافة
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    const file = files[0];

    if (file) {
      setFormData({
        ...formData,
        [name]: file,
      });

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews((prev) => ({
          ...prev,
          [name]: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // تغيير الصور مع عرض المعاينة للتعديل
  const handleEditFileChange = (e) => {
    const { name, files } = e.target;
    const file = files[0];

    if (file) {
      setEditFormData({
        ...editFormData,
        [name]: file,
      });

      const reader = new FileReader();
      reader.onloadend = () => {
        setEditPreviews((prev) => ({
          ...prev,
          [name]: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // مسح معاينة الصورة للإضافة
  const removePreview = (imageType) => {
    setPreviews((prev) => ({
      ...prev,
      [imageType]: null,
    }));

    setFormData((prev) => ({
      ...prev,
      [imageType]: null,
    }));

    if (imageType === "personal_image" && personalImageRef.current) {
      personalImageRef.current.value = "";
    }
    if (imageType === "id_card_image" && idCardImageRef.current) {
      idCardImageRef.current.value = "";
    }
  };

  // مسح معاينة الصورة للتعديل
  const removeEditPreview = (imageType) => {
    setEditPreviews((prev) => ({
      ...prev,
      [imageType]: null,
    }));

    setEditFormData((prev) => ({
      ...prev,
      [imageType]: null,
    }));

    if (imageType === "personal_image" && editPersonalImageRef.current) {
      editPersonalImageRef.current.value = "";
    }
    if (imageType === "id_card_image" && editIdCardImageRef.current) {
      editIdCardImageRef.current.value = "";
    }
  };

  // إضافة موظف جديد
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null && formData[key] !== undefined) {
          if (key === "personal_image" || key === "id_card_image") {
            if (formData[key]) {
              data.append(key, formData[key]);
            }
          } else {
            data.append(key, formData[key]);
          }
        }
      });

      const response = await fetch(
        "https://backendthree.mansourpack.com/api/employee/register",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: data,
        }
      );

      const result = await response.json();

      if (result.status) {
        setOpen(false);
        setSuccess(true);

        await fetchEmployees();

        setTimeout(() => setSuccess(false), 3000);

        // إعادة تعيين الفورم
        setFormData({
          name: "",
          national_id: "",
          gender: "male",
          phone: "",
          job_title: "",
          role: "employee",
          department: "",
          work_days: 22,
          salary_type: "monthly",
          salary: "",
          start_date: "",
          birth_date: "",
          governorate: "",
          id_card_image: null,
          personal_image: null,
          password: "",
          shift_id: "",
          retirement_years_left: 20,
          qr_token: "",
        });

        setPreviews({
          personal_image: null,
          id_card_image: null,
        });
      } else {
        showMessage(result.message || "حدث خطأ في الإضافة", "error");
      }
    } catch (error) {
      console.error("Error adding employee:", error);
      showMessage("حدث خطأ في إضافة الموظف", "error");
    }
  };

  /*الحذف*/
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleDelete = async () => {
    try {
      if (!selectedItem) return;

      const token = localStorage.getItem("token");
      const response = await fetch(
        `https://backendthree.mansourpack.com/api/employee/destroy/${selectedItem.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ id: selectedItem.id }),
        }
      );

      const result = await response.json();

      if (result.status) {
        showMessage("تم حذف الموظف بنجاح");
        setOpenDelete(false);
        await fetchEmployees();
      } else {
        showMessage(result.message || "حدث خطأ في الحذف", "error");
      }
    } catch (error) {
      console.error("Error deleting employee:", error);
      showMessage("حدث خطأ في حذف الموظف", "error");
    }
  };

  /*التعديل*/
  const [openEdit, setOpenEdit] = useState(false);
  const [successedit, setSuccessEdit] = useState(false);

  const handleEditClick = (employee) => {
    setSelectedItem(employee);

    // تعبئة بيانات الفورم
    const formattedData = {
      name: employee.name || "",
      national_id: employee.national_id || "",
      gender: employee.gender || "male",
      phone: employee.phone || "",
      job_title: employee.job_title || "",
      role: employee.role || "employee",
      department: employee.department || "",
      work_days: employee.work_days || 22,
      salary_type: employee.salary_type || "monthly",
      salary: employee.salary || "",
      start_date: employee.start_date ? employee.start_date.split("T")[0] : "",
      birth_date: employee.birth_date ? employee.birth_date.split("T")[0] : "",
      governorate: employee.governorate || "",
      id_card_image: null,
      personal_image: null,
      password: "",
      shift_id: employee.shift_id || "",
      retirement_years_left: employee.retirement_years_left || 20,
      qr_token: "",
    };

    setEditFormData(formattedData);

    // تعبئة معاينة الصور
    setEditPreviews({
      personal_image: employee.personal_image
        ? `https://backendthree.mansourpack.com/storage/${employee.personal_image}`
        : null,
      id_card_image: employee.id_card_image
        ? `https://backendthree.mansourpack.com/storage/${employee.id_card_image}`
        : null,
    });

    setOpenEdit(true);
  };

  const handleUpdateItem = async (e) => {
    e.preventDefault();
    try {
      if (!selectedItem) return;

      const token = localStorage.getItem("token");
      const data = new FormData();

      // إضافة جميع الحقول
      Object.keys(editFormData).forEach((key) => {
        if (editFormData[key] !== null && editFormData[key] !== undefined) {
          if (key === "personal_image" || key === "id_card_image") {
            if (editFormData[key]) {
              data.append(key, editFormData[key]);
            }
          } else {
            data.append(key, editFormData[key]);
          }
        }
      });

      // إضافة ID للموظف
      data.append("id", selectedItem.id);

      const response = await fetch(
        `https://backendthree.mansourpack.com/api/employee/update/${selectedItem.id}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: data,
        }
      );

      const result = await response.json();

      if (result.status) {
        setOpenEdit(false);
        setSuccessEdit(true);
        await fetchEmployees();

        setTimeout(() => setSuccessEdit(false), 3000);

        // إعادة تعيين
        setEditFormData({
          name: "",
          national_id: "",
          gender: "male",
          phone: "",
          job_title: "",
          role: "employee",
          department: "",
          work_days: 22,
          salary_type: "monthly",
          salary: "",
          start_date: "",
          birth_date: "",
          governorate: "",
          id_card_image: null,
          personal_image: null,
          password: "",
          shift_id: "",
          retirement_years_left: 20,
          qr_token: "",
        });

        setEditPreviews({
          personal_image: null,
          id_card_image: null,
        });
      } else {
        showMessage(result.message || "حدث خطأ في التحديث", "error");
      }
    } catch (error) {
      console.error("Error updating employee:", error);
      showMessage("حدث خطأ في تحديث بيانات الموظف", "error");
    }
  };

  /*عرض التفاصيل*/
  const [openShow, setOpenShow] = useState(false);

  const handleShow = async (employee) => {
    try {
      setSelectedItem(employee);
      const token = localStorage.getItem("token");

      const response = await fetch(
        `https://backendthree.mansourpack.com/api/employee/show/${employee.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();

      if (result.status) {
        setEmployeeDetails(result.data);
        setOpenShow(true);
      } else {
        showMessage(result.message || "حدث خطأ في جلب البيانات", "error");
      }
    } catch (error) {
      console.error("Error fetching employee details:", error);
      showMessage("حدث خطأ في جلب بيانات الموظف", "error");
    }
  };

  // استخراج الأقسام الفريدة للفلتر
  const uniqueDepartments = [
    ...new Set(employees.map((emp) => emp.department).filter(Boolean)),
  ];
  const uniqueJobTitles = [
    ...new Set(employees.map((emp) => emp.job_title).filter(Boolean)),
  ];

  // إعداد أعمدة الجدول
  const columns = [
    {
      label: "الصورة",
      key: "personal_image",
      render: (value, row) => (
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            overflow: "hidden",
          }}
        >
          {value ? (
            <img
              src={`https://backendthree.mansourpack.com/storage/${value}`}
              alt="صورة الموظف"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = "none";
                e.target.parentElement.innerHTML = `
                  <div style="width:100%;height:100%;background-color:#f0f0f0;display:flex;align-items:center;justify-content:center;border-radius:50%;">
                    <span>${row.name ? row.name.charAt(0) : "?"}</span>
                  </div>
                `;
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#f0f0f0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
              }}
            >
              <span>{row.name ? row.name.charAt(0) : "?"}</span>
            </div>
          )}
        </div>
      ),
    },
    { label: "#", key: "id" },
    { label: "الاسم", key: "name" },
    { label: "الرقم القومي", key: "national_id" },
    { label: "رقم الهاتف", key: "phone" },
    {
      label: "النوع",
      key: "gender",
      render: (value) => (value === "male" ? "ذكر" : "أنثى"),
    },
    { label: "المسمى الوظيفي", key: "job_title" },
    { label: "القسم", key: "department" },
    { label: "عدد الأيام الشهرية", key: "work_days" },
    {
      label: "نوع الراتب",
      key: "salary_type",
      render: (value) => (value === "monthly" ? "شهري" : "يومي"),
    },
    {
      label: "تاريخ التعيين",
      key: "start_date",
      render: (value) =>
        value ? new Date(value).toLocaleDateString("ar-EG") : "-",
    },
  ];

  const actions = [
    (row) => (
      <span
        onClick={() => handleEditClick(row)}
        style={{ cursor: "pointer", margin: "0 5px" }}
      >
        <EdittIcon />
      </span>
    ),

    (row) => (
      <span
        onClick={() => {
          setSelectedItem(row);
          setOpenDelete(true);
        }}
        style={{ cursor: "pointer", margin: "0 5px" }}
      >
        <DeleteIcon style={{ color: "red" }} />
      </span>
    ),
    (row) => (
      <span
        onClick={() => handleShow(row)}
        style={{ cursor: "pointer", margin: "0 5px" }}
      >
        <EyeeIcon />
      </span>
    ),
  ];

  /*التحويل بين الكارد والجدول*/
  const [viewMode, setViewMode] = useState("table"); // <-- table أو card
  const handleToggleView = () => {
    setViewMode(viewMode === "table" ? "card" : "table");
  };

  return (
    <div className="homep">
      <SideBarHR />
      <NavNotification />
      <Operations
        title="قائمة الموظفين"
        icon={<ClientsIcon />}
        actions={
          <>
            <button
              onClick={() => setOpen(true)}
              className="buttonglobal bluebutton"
            >
              إضافة جديد
            </button>
            <button className="buttonglobal banfseg" onClick={handleToggleView}>
              {viewMode === "table" ? "عرض كروت" : "عرض جدول"}
            </button>
          </>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label>النوع</label>
                <select
                  name="gender"
                  value={filters.gender}
                  onChange={handleFilterChange}
                >
                  <option value="">الكل</option>
                  <option value="male">ذكر</option>
                  <option value="female">أنثى</option>
                </select>
              </div>
              <div className="filter">
                <label>القسم</label>
                <select
                  name="department"
                  value={filters.department}
                  onChange={handleFilterChange}
                >
                  <option value="">الكل</option>
                  {uniqueDepartments.map((dept, index) => (
                    <option key={index} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter">
                <label>المسمى الوظيفي</label>
                <select
                  name="job_title"
                  value={filters.job_title}
                  onChange={handleFilterChange}
                >
                  <option value="">الكل</option>
                  {uniqueJobTitles.map((title, index) => (
                    <option key={index} value={title}>
                      {title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter">
                <label>تاريخ التوظيف</label>
                <input
                  type="date"
                  name="start_date"
                  value={filters.start_date}
                  onChange={handleFilterChange}
                />
              </div>

              <div className="filter">
                <label>بحث سريع</label>
                <input
                  type="text"
                  placeholder="ابحث بالاسم أو الرقم..."
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                />
              </div>
            </div>

            <div className="SC">
              <button
                className="operabut"
                style={{ backgroundColor: "#62b7e5" }}
                onClick={clearFilters}
              >
                <ClearIcon />
              </button>
            </div>
          </div>
        }
      />

{loading ? (
  <div style={{ textAlign: "center", padding: "50px" }}>
    جاري تحميل البيانات...
  </div>
) : (
  <>
    {viewMode === "table" && (
      <TableView
        tableId="table-to-print"
        columns={columns}
        data={filteredItems.slice((page - 1) * limit, page * limit)}
        page={page}
        total={filteredItems.length}
        limit={limit}
        onPageChange={(p) => setPage(p)}
        actions={actions}
      />
    )}

    {/* ================== CARD VIEW ================== */}
    {viewMode === "card" && (
      <>
        <div className="Gside gridrow">
          {filteredItems.slice((page - 1) * limit, page * limit).map((item) => (
            <EmployeesCard 
              key={item.id} 
              data={item}
              onView={handleShow}
              onEdit={handleEditClick}
              onDelete={(emp) => {
                setSelectedItem(emp);
                setOpenDelete(true);
              }}
            />
          ))}
        </div>
        

      </>
    )}
  </>
)}

      {/* فورم الإضافة */}
      <MainModal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setPreviews({
            personal_image: null,
            id_card_image: null,
          });
        }}
        title="إضافة موظف جديد"
        icon={<Add />}
      >
        <form onSubmit={handleSubmit}>
          <div className="parts">
            {/* معلومات الموظف */}
            <div className="partone">
              <h5 className="htitle">معلومات الموظف</h5>
              <div className="lableshr">
                <div className="lable full">
                  <label>الاسم بالكامل </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="lable full">
                  <label>الرقم القومي </label>
                  <input
                    type="text"
                    name="national_id"
                    value={formData.national_id}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="lableshr">
                <div className="lable full">
                  <label>رقم الهاتف </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="lable full">
                  <label>النوع </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="male">ذكر</option>
                    <option value="female">أنثى</option>
                  </select>
                </div>
              </div>

              <div className="lableshr">
                <div className="lable full">
                  <label>تاريخ الميلاد </label>
                  <input
                    type="date"
                    name="birth_date"
                    value={formData.birth_date}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="lable full">
                  <label>المحافظة </label>
                  <input
                    type="text"
                    name="governorate"
                    value={formData.governorate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="lableshr">
                <div className="lable full">
                  <label>كلمة المرور </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="lable full">
                  <label>السنوات المتبقية للتقاعد</label>
                  <input
                    type="number"
                    name="retirement_years_left"
                    value={formData.retirement_years_left}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>

            {/* معلومات العمل */}
            <div className="partone">
              <h5 className="htitle">معلومات العمل</h5>
              <div className="lableshr">
                <div className="lable full">
                  <label>المسمى الوظيفي </label>
                  <input
                    type="text"
                    name="job_title"
                    value={formData.job_title}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="lable full">
                  <label>القسم </label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="lableshr">
                <div className="lable full">
                  <label>الدور *</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="employee">موظف</option>
                    <option value="admin">مدير</option>
                    <option value="hr">موارد بشرية</option>
                  </select>
                </div>
                <div className="lable full">
                  <label>عدد أيام العمل الشهرية </label>
                  <input
                    type="number"
                    name="work_days"
                    value={formData.work_days}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="lableshr">
                <div className="lable full">
                  <label>نوع الراتب </label>
                  <select
                    name="salary_type"
                    value={formData.salary_type}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="monthly">شهري</option>
                    <option value="daily">يومي</option>
                  </select>
                </div>
                <div className="lable full">
                  <label>الراتب </label>
                  <input
                    type="number"
                    name="salary"
                    value={formData.salary}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="lableshr">
                <div className="lable full">
                  <label>تاريخ التعيين </label>
                  <input
                    type="date"
                    name="start_date"
                    value={formData.start_date}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="lable full">
                  <label>الوردية </label>
                  <select
                    name="shift_id"
                    value={formData.shift_id}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">اختر الوردية</option>
                    {shifts.map((shift) => (
                      <option key={shift.id} value={shift.id}>
                        {shift.name} ({shift.start_time} - {shift.end_time})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="lableshr">
                <div className="lable full">
                  <label>بار كود </label>
                  <input
                    type="text"
                    name="qr_token"
                    value={formData.qr_token}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          <br />

          <div className="parts">
            {/* الصورة الشخصية */}
            <div className="partone">
              <h5 className="htitle">الصورة الشخصية (اختياري)</h5>
              <div className="lables">
                <div className="lable full">
                  <label>رفع الصورة الشخصية</label>
                  <input
                    type="file"
                    name="personal_image"
                    onChange={handleFileChange}
                    accept="image/*"
                    ref={personalImageRef}
                  />
                </div>

                {previews.personal_image && (
                  <div className="preview-container">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginTop: "10px",
                        gap: "10px",
                      }}
                    >
                      <img
                        src={previews.personal_image}
                        alt="معاينة الصورة الشخصية"
                        style={{
                          width: "80px",
                          height: "80px",
                          borderRadius: "8px",
                          objectFit: "cover",
                          border: "1px solid #ddd",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => removePreview("personal_image")}
                        style={{
                          backgroundColor: "#ff4757",
                          color: "white",
                          border: "none",
                          padding: "5px 10px",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "14px",
                        }}
                      >
                        إزالة
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* صورة البطاقة */}
            <div className="partone">
              <h5 className="htitle">صورة البطاقة (اختياري)</h5>
              <div className="lables">
                <div className="lable full">
                  <label>رفع صورة البطاقة</label>
                  <input
                    type="file"
                    name="id_card_image"
                    onChange={handleFileChange}
                    accept="image/*"
                    ref={idCardImageRef}
                  />
                </div>

                {previews.id_card_image && (
                  <div className="preview-container">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginTop: "10px",
                        gap: "10px",
                      }}
                    >
                      <img
                        src={previews.id_card_image}
                        alt="معاينة صورة البطاقة"
                        style={{
                          width: "120px",
                          height: "80px",
                          borderRadius: "8px",
                          objectFit: "cover",
                          border: "1px solid #ddd",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => removePreview("id_card_image")}
                        style={{
                          backgroundColor: "#ff4757",
                          color: "white",
                          border: "none",
                          padding: "5px 10px",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "14px",
                        }}
                      >
                        إزالة
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="save">
            <button type="submit" className="buttonglobal bluebutton">
              حفظ الموظف
            </button>
          </div>
        </form>
      </MainModal>
      {success && <Success />}

      {/* فورم التعديل */}
      <MainModal
        isOpen={openEdit}
        onClose={() => {
          setOpenEdit(false);
          setEditPreviews({
            personal_image: null,
            id_card_image: null,
          });
        }}
        title="تعديل بيانات الموظف"
        icon={<Add />}
      >
        <form onSubmit={handleUpdateItem}>
          <div className="parts">
            {/* معلومات الموظف */}
            <div className="partone">
              <h5 className="htitle">معلومات الموظف</h5>
              <div className="lableshr">
                <div className="lable full">
                  <label>الاسم بالكامل </label>
                  <input
                    type="text"
                    name="name"
                    value={editFormData.name}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
                <div className="lable full">
                  <label>الرقم القومي </label>
                  <input
                    type="text"
                    name="national_id"
                    value={editFormData.national_id}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
              </div>

              <div className="lableshr">
                <div className="lable full">
                  <label>رقم الهاتف </label>
                  <input
                    type="text"
                    name="phone"
                    value={editFormData.phone}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
                <div className="lable full">
                  <label>النوع </label>
                  <select
                    name="gender"
                    value={editFormData.gender}
                    onChange={handleEditInputChange}
                    required
                  >
                    <option value="male">ذكر</option>
                    <option value="female">أنثى</option>
                  </select>
                </div>
              </div>

              <div className="lableshr">
                <div className="lable full">
                  <label>تاريخ الميلاد </label>
                  <input
                    type="date"
                    name="birth_date"
                    value={editFormData.birth_date}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
                <div className="lable full">
                  <label>المحافظة </label>
                  <input
                    type="text"
                    name="governorate"
                    value={editFormData.governorate}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
              </div>

              <div className="lableshr">
                <div className="lable full">
                  <label>كلمة المرور (اترك فارغاً للحفاظ على الحالي)</label>
                  <input
                    type="password"
                    name="password"
                    value={editFormData.password}
                    onChange={handleEditInputChange}
                  />
                </div>
                <div className="lable full">
                  <label>السنوات المتبقية للتقاعد</label>
                  <input
                    type="number"
                    name="retirement_years_left"
                    value={editFormData.retirement_years_left}
                    onChange={handleEditInputChange}
                  />
                </div>
              </div>
            </div>

            {/* معلومات العمل */}
            <div className="partone">
              <h5 className="htitle">معلومات العمل</h5>
              <div className="lableshr">
                <div className="lable full">
                  <label>المسمى الوظيفي </label>
                  <input
                    type="text"
                    name="job_title"
                    value={editFormData.job_title}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
                <div className="lable full">
                  <label>القسم </label>
                  <input
                    type="text"
                    name="department"
                    value={editFormData.department}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
              </div>

              <div className="lableshr">
                <div className="lable full">
                  <label>الدور </label>
                  <select
                    name="role"
                    value={editFormData.role}
                    onChange={handleEditInputChange}
                    required
                  >
                    <option value="employee">موظف</option>
                    <option value="admin">مدير</option>
                    <option value="hr">موارد بشرية</option>
                  </select>
                </div>
                <div className="lable full">
                  <label>عدد أيام العمل الشهرية </label>
                  <input
                    type="number"
                    name="work_days"
                    value={editFormData.work_days}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
              </div>

              <div className="lableshr">
                <div className="lable full">
                  <label>نوع الراتب </label>
                  <select
                    name="salary_type"
                    value={editFormData.salary_type}
                    onChange={handleEditInputChange}
                    required
                  >
                    <option value="monthly">شهري</option>
                    <option value="daily">يومي</option>
                  </select>
                </div>
                <div className="lable full">
                  <label>الراتب </label>
                  <input
                    type="number"
                    name="salary"
                    value={editFormData.salary}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
              </div>

              <div className="lableshr">
                <div className="lable full">
                  <label>تاريخ التعيين </label>
                  <input
                    type="date"
                    name="start_date"
                    value={editFormData.start_date}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
                <div className="lable full">
                  <label>الوردية </label>
                  <select
                    name="shift_id"
                    value={editFormData.shift_id}
                    onChange={handleEditInputChange}
                    required
                  >
                    <option value="">اختر الوردية</option>
                    {shifts.map((shift) => (
                      <option key={shift.id} value={shift.id}>
                        {shift.name} ({shift.start_time} - {shift.end_time})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="lableshr">
                <div className="lable full">
                  <label>بار كود </label>
                  <input
                    type="text"
                    name="qr_token"
                    value={editFormData.qr_token}
                    onChange={handleEditInputChange}
                  />
                </div>
              </div>
            </div>
          </div>

          <br />

          <div className="parts">
            {/* الصورة الشخصية */}
            <div className="partone">
              <h5 className="htitle">الصورة الشخصية (اختياري)</h5>
              <div className="lables">
                <div className="lable full">
                  <label>رفع الصورة الشخصية</label>
                  <input
                    type="file"
                    name="personal_image"
                    onChange={handleEditFileChange}
                    accept="image/*"
                    ref={editPersonalImageRef}
                  />
                </div>

                {editPreviews.personal_image && (
                  <div className="preview-container">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginTop: "10px",
                        gap: "10px",
                      }}
                    >
                      <img
                        src={editPreviews.personal_image}
                        alt="معاينة الصورة الشخصية"
                        style={{
                          width: "80px",
                          height: "80px",
                          borderRadius: "8px",
                          objectFit: "cover",
                          border: "1px solid #ddd",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => removeEditPreview("personal_image")}
                        style={{
                          backgroundColor: "#ff4757",
                          color: "white",
                          border: "none",
                          padding: "5px 10px",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "14px",
                        }}
                      >
                        إزالة
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* صورة البطاقة */}
            <div className="partone">
              <h5 className="htitle">صورة البطاقة (اختياري)</h5>
              <div className="lables">
                <div className="lable full">
                  <label>رفع صورة البطاقة</label>
                  <input
                    type="file"
                    name="id_card_image"
                    onChange={handleEditFileChange}
                    accept="image/*"
                    ref={editIdCardImageRef}
                  />
                </div>

                {editPreviews.id_card_image && (
                  <div className="preview-container">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginTop: "10px",
                        gap: "10px",
                      }}
                    >
                      <img
                        src={editPreviews.id_card_image}
                        alt="معاينة صورة البطاقة"
                        style={{
                          width: "120px",
                          height: "80px",
                          borderRadius: "8px",
                          objectFit: "cover",
                          border: "1px solid #ddd",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => removeEditPreview("id_card_image")}
                        style={{
                          backgroundColor: "#ff4757",
                          color: "white",
                          border: "none",
                          padding: "5px 10px",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "14px",
                        }}
                      >
                        إزالة
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="save">
            <button type="submit" className="buttonglobal bluebutton">
              تحديث البيانات 
            </button>
          </div>
        </form>
      </MainModal>
      {successedit && <SuccessEdite />}

      {/* عرض بيانات الموظف */}
      <MainModal
        isOpen={openShow}
        onClose={() => {
          setOpenShow(false);
          setEmployeeDetails(null);
        }}
        title="عرض بيانات الموظف"
        icon={<Add />}
      >
        {employeeDetails && (
          <div className="employee-details">
            {/* الصفحة العلوية: الصورة والاسم وتاريخ الإضافة */}
            <div
              className="employee-header"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "30px",
                paddingBottom: "20px",
                borderBottom: "1px solid #eee",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "20px" }}
              >
                <div
                  style={{
                    width: "100px",
                    height: "100px",
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "2px solid #ddd",
                  }}
                >
                  {employeeDetails.personal_image ? (
                    <img
                      src={`https://backendthree.mansourpack.com/storage/${employeeDetails.personal_image}`}
                      alt="صورة الموظف"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = "none";
                        e.target.parentElement.innerHTML = `
                          <div style="width:100%;height:100%;background-color:#f0f0f0;display:flex;align-items:center;justify-content:center;border-radius:50%;">
                            <span style="font-size:24px;font-weight:bold">
                              ${
                                employeeDetails.name
                                  ? employeeDetails.name.charAt(0)
                                  : "?"
                              }
                            </span>
                          </div>
                        `;
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        backgroundColor: "#f0f0f0",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "50%",
                      }}
                    >
                      <span style={{ fontSize: "24px", fontWeight: "bold" }}>
                        {employeeDetails.name
                          ? employeeDetails.name.charAt(0)
                          : "?"}
                      </span>
                    </div>
                  )}
                </div>
                <div>
                  <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>
                    {employeeDetails.name}
                  </h3>
                  <p style={{ margin: "0", color: "#666" }}>
                    {employeeDetails.job_title}
                  </p>
                </div>
              </div>

              <div style={{ textAlign: "right" }}>
                <p style={{ margin: "0 0 5px 0", color: "#666" }}>
                  <strong>تاريخ الإضافة:</strong>
                </p>
                <p style={{ margin: "0", color: "#333" }}>
                  {employeeDetails.created_at
                    ? new Date(employeeDetails.created_at).toLocaleDateString(
                        "ar-EG",
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        }
                      )
                    : "-"}
                </p>
              </div>
            </div>

            <div className="parts">
              {/* معلومات الموظف */}
              <div className="partone">
                <h5
                  className="htitle"
                  style={{ color: "#2c3e50", marginBottom: "20px" }}
                >
                  معلومات الموظف
                </h5>
                <div className="lableshr">
                  <div className="lable full">
                    <label>الرقم القومي</label>
                    <div className="info-value">
                      {employeeDetails.national_id || "-"}
                    </div>
                  </div>
                  <div className="lable full">
                    <label>رقم الهاتف</label>
                    <div className="info-value">
                      {employeeDetails.phone || "-"}
                    </div>
                  </div>
                </div>

                <div className="lableshr">
                  <div className="lable full">
                    <label>النوع</label>
                    <div className="info-value">
                      {employeeDetails.gender === "male" ? "ذكر" : "أنثى"}
                    </div>
                  </div>
                  <div className="lable full">
                    <label>تاريخ الميلاد</label>
                    <div className="info-value">
                      {employeeDetails.birth_date
                        ? new Date(
                            employeeDetails.birth_date
                          ).toLocaleDateString("ar-EG")
                        : "-"}
                    </div>
                  </div>
                </div>

                <div className="lableshr">
                  <div className="lable full">
                    <label>المحافظة</label>
                    <div className="info-value">
                      {employeeDetails.governorate || "-"}
                    </div>
                  </div>
                  <div className="lable full">
                    <label>اسم المستخدم</label>
                    <div className="info-value">
                      {employeeDetails.username || "-"}
                    </div>
                  </div>
                </div>

                <div className="lableshr">
                  <div className="lable full">
                    <label>السنوات المتبقية للتقاعد</label>
                    <div className="info-value">
                      {employeeDetails.retirement_years_left || "-"}
                    </div>
                  </div>
                  <div className="lable full">
                    <label>ملاحظات</label>
                    <div className="info-value">
                      {employeeDetails.notes || "-"}
                    </div>
                  </div>
                </div>
              </div>

              {/* معلومات العمل */}
              <div className="partone">
                <h5
                  className="htitle"
                  style={{ color: "#2c3e50", marginBottom: "20px" }}
                >
                  معلومات العمل
                </h5>
                <div className="lableshr">
                  <div className="lable full">
                    <label>المسمى الوظيفي</label>
                    <div className="info-value">
                      {employeeDetails.job_title || "-"}
                    </div>
                  </div>
                  <div className="lable full">
                    <label>القسم</label>
                    <div className="info-value">
                      {employeeDetails.department || "-"}
                    </div>
                  </div>
                </div>

                <div className="lableshr">
                  <div className="lable full">
                    <label>الدور</label>
                    <div className="info-value">
                      {employeeDetails.role || "-"}
                    </div>
                  </div>
                  <div className="lable full">
                    <label>عدد أيام العمل الشهرية</label>
                    <div className="info-value">
                      {employeeDetails.work_days || "-"}
                    </div>
                  </div>
                </div>

                <div className="lableshr">
                  <div className="lable full">
                    <label>نوع الراتب</label>
                    <div className="info-value">
                      {employeeDetails.salary_type === "monthly"
                        ? "شهري"
                        : "يومي"}
                    </div>
                  </div>
                  <div className="lable full">
                    <label>الراتب</label>
                    <div className="info-value">
                      {employeeDetails.salary
                        ? `${parseFloat(employeeDetails.salary).toLocaleString(
                            "ar-EG"
                          )} جنيه`
                        : "-"}
                    </div>
                  </div>
                </div>

                <div className="lableshr">
                  <div className="lable full">
                    <label>تاريخ التعيين</label>
                    <div className="info-value">
                      {employeeDetails.start_date
                        ? new Date(
                            employeeDetails.start_date
                          ).toLocaleDateString("ar-EG")
                        : "-"}
                    </div>
                  </div>
                  <div className="lable full">
                    <label>الإجازة</label>
                    <div className="info-value">
                      {employeeDetails.has_vacation ? "نعم" : "لا"}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <br />

            {/* الصور */}
            <div className="parts">
              <div className="partone">
                <h5
                  className="htitle"
                  style={{ color: "#2c3e50", marginBottom: "20px" }}
                >
                  الصورة الشخصية
                </h5>
                {employeeDetails.personal_image ? (
                  <div className="image-preview">
                    <img
                      src={`https://backendthree.mansourpack.com/storage/${employeeDetails.personal_image}`}
                      alt="الصورة الشخصية"
                      style={{
                        width: "200px",
                        height: "200px",
                        borderRadius: "8px",
                        objectFit: "cover",
                        border: "1px solid #ddd",
                      }}
                    />
                  </div>
                ) : (
                  <p style={{ color: "#666" }}>لا توجد صورة شخصية</p>
                )}
              </div>

              <div className="partone">
                <h5
                  className="htitle"
                  style={{ color: "#2c3e50", marginBottom: "20px" }}
                >
                  صورة البطاقة
                </h5>
                {employeeDetails.id_card_image ? (
                  <div className="image-preview">
                    <img
                      src={`https://backendthree.mansourpack.com/storage/${employeeDetails.id_card_image}`}
                      alt="صورة البطاقة"
                      style={{
                        width: "300px",
                        height: "200px",
                        borderRadius: "8px",
                        objectFit: "contain",
                        border: "1px solid #ddd",
                        backgroundColor: "#f5f5f5",
                      }}
                    />
                  </div>
                ) : (
                  <p style={{ color: "#666" }}>لا توجد صورة بطاقة</p>
                )}
              </div>
            </div>

            <style>{`
              .info-value {
                padding: 8px 12px;
                background-color: #f8f9fa;
                border-radius: 4px;
                border: 1px solid #dee2e6;
                margin-top: 5px;
                min-height: 40px;
                display: flex;
                align-items: center;
              }
              
              .lable label {
                font-weight: 600;
                color: #495057;
              }
            `}</style>
          </div>
        )}
      </MainModal>

      <Delete
        isOpen={openDelete}
        onClose={() => setOpenDelete(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default EmployeesHR;
