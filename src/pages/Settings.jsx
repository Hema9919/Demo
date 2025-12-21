

import "./css/Pages.css";
import SideBar from "./../components/SideBar";
import NavNotification from "./../components/NavNotification";
import { Add, SettingsIcon, DeleteIcon } from "./../components/icons/icons";
import Operations from "./../components/Operations";
import MainModal from "./../components/MainModelP";
import { useState, useEffect } from "react";
import Success from "./../components/Subcomponents/Success";
import TableView from "./../components/Subcomponents/TableView";
import Delete from "./../components/Subcomponents/Delete";
import Layout from "../components/Layout";

const Settings = () => {
  const [openDelete, setOpenDelete] = useState(false);
  const [success, setSuccess] = useState(false);
  const [open1, setOpen1] = useState(false); // جزاءات
  const [open2, setOpen2] = useState(false); // وحدة
  const [open3, setOpen3] = useState(false); // قسم
  const [open4, setOpen4] = useState(false); // كرتونة
  const [open5, setOpen5] = useState(false); // شيفتات
  const [open6, setOpen6] = useState(false); // عرض جزاءات الشيفت
  const [open7, setOpen7] = useState(false); // عرض جزاءات الشيفت

  const [shifts, setShifts] = useState([]);
  const [units, setUnits] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [cartonTypes, setCartonTypes] = useState([]);
  const [penalties, setPenalties] = useState([]);

  const [pageShifts, setPageShifts] = useState(1);
  const [pageUnits, setPageUnits] = useState(1);
  const [pageDepartments, setPageDepartments] = useState(1);
  const [pageCartonTypes, setPageCartonTypes] = useState(1);
  const limit = 10;
const [cashBoxes, setCashBoxes] = useState([]);
const [pageCashBoxes, setPageCashBoxes] = useState(1);

// فرم فتح حساب
const [cashBoxForm, setCashBoxForm] = useState({
  name: "",
  type: "cash_box",
  initial_balance: ""
});
  // فرم جزاءات
  const [penaltyForm, setPenaltyForm] = useState({
    shift_id: "",
    from_minute: "",
    to_minute: "",
    type: "fixed",
    amount: "",
  });

  // فرم وحدة
  const [unitForm, setUnitForm] = useState({
    name: "",
  });

  // فرم قسم
  const [departmentForm, setDepartmentForm] = useState({
    name: "",
  });

  // فرم كرتونة
  const [cartonForm, setCartonForm] = useState({
    name: "",
    weight: "",
  });

  // فرم شيفتات
  const [shiftForm, setShiftForm] = useState({
    name: "",
    start_time: "",
    end_time: "",
    late_after: "",
    work_hours: "",
    is_night: false,
  });

  const [selectedShiftForPenalties, setSelectedShiftForPenalties] =
    useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  // جلب البيانات عند تحميل الصفحة
// جلب البيانات عند تحميل الصفحة
useEffect(() => {
  fetchShifts();
  fetchUnits();
  fetchDepartments();
  fetchCartonTypes();
  fetchCashBoxes(); // أضف هذا السطر
}, []);

  // جلب الشيفتات
  const fetchShifts = async () => {
    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/hr/indexShift",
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
          setShifts(result.data || []);
        }
      }
    } catch (error) {
      console.error("Error fetching shifts:", error);
    }
  };

  // جلب الوحدات
  const fetchUnits = async () => {
    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/item/unit/index",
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
          setUnits(result.data || []);
        }
      }
    } catch (error) {
      console.error("Error fetching units:", error);
    }
  };

  // جلب الأقسام
  const fetchDepartments = async () => {
    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/item/department/index",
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
          setDepartments(result.data || []);
        }
      }
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  // جلب الكراتين
  const fetchCartonTypes = async () => {
    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/cartonType/index",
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
          setCartonTypes(result.data || []);
        }
      }
    } catch (error) {
      console.error("Error fetching carton types:", error);
    }
  };

// جلب الحسابات
const fetchCashBoxes = async () => {
  try {
    const response = await fetch(
      "https://backendthree.mansourpack.com/api/cash-box/index",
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
      // قد تكون البيانات مباشرة أو داخل result.data
      if (result.data) {
        // إذا كانت البيانات في result.data
        if (Array.isArray(result.data)) {
          setCashBoxes(result.data);
        } else {
          // إذا كانت بيانات مفردة، وضعها في مصفوفة
          setCashBoxes([result.data]);
        }
      } else if (Array.isArray(result)) {
        setCashBoxes(result);
      }
    }
  } catch (error) {
    console.error("Error fetching cash boxes:", error);
  }
};

// إضافة حساب
const handleAddCashBox = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await fetch(
      "https://backendthree.mansourpack.com/api/cash-box/store",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...cashBoxForm,
          initial_balance: parseFloat(cashBoxForm.initial_balance)
        }),
      }
    );

    if (response.ok) {
      const result = await response.json();
      if (result.message) {
        setSuccess(true);
        setOpen7(false);
        setCashBoxForm({
          name: "",
          type: "cash_box",
          initial_balance: ""
        });
        fetchCashBoxes();
      }
    }
  } catch (error) {
    console.error("Error adding cash box:", error);
  } finally {
    setLoading(false);
  }
};



  // جلب جزاءات شيفت معين
  const fetchPenalties = async (shiftId) => {
    try {
      const response = await fetch(
        `https://backendthree.mansourpack.com/api/hr/late/indexShift/${shiftId}`,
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
        if (Array.isArray(result)) {
          setPenalties(result);
        }
      }
    } catch (error) {
      console.error("Error fetching penalties:", error);
    }
  };

  // إضافة جزاء
  const handleAddPenalty = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/hr/late/storeShift",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(penaltyForm),
        }
      );

      if (response.ok) {
        const result = await response.json();
        if (result.status) {
          setSuccess(true);
          setOpen1(false);
          setPenaltyForm({
            shift_id: "",
            from_minute: "",
            to_minute: "",
            type: "fixed",
            amount: "",
          });

          // تحديث جزاءات الشيفت المختار
          if (penaltyForm.shift_id) {
            fetchPenalties(penaltyForm.shift_id);
          }
        }
      }
    } catch (error) {
      console.error("Error adding penalty:", error);
    } finally {
      setLoading(false);
    }
  };

  // إضافة وحدة
  const handleAddUnit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/item/unit/store",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(unitForm),
        }
      );

      if (response.ok) {
        const result = await response.json();
        if (result.status) {
          setSuccess(true);
          setOpen2(false);
          setUnitForm({ name: "" });
          fetchUnits();
        }
      }
    } catch (error) {
      console.error("Error adding unit:", error);
    } finally {
      setLoading(false);
    }
  };

  // إضافة قسم
  const handleAddDepartment = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/item/department/store",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(departmentForm),
        }
      );

      if (response.ok) {
        const result = await response.json();
        if (result.status) {
          setSuccess(true);
          setOpen3(false);
          setDepartmentForm({ name: "" });
          fetchDepartments();
        }
      }
    } catch (error) {
      console.error("Error adding department:", error);
    } finally {
      setLoading(false);
    }
  };

  // إضافة كرتونة
  const handleAddCarton = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/cartonType/store",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(cartonForm),
        }
      );

      if (response.ok) {
        const result = await response.json();
        if (result.status) {
          setSuccess(true);
          setOpen4(false);
          setCartonForm({ name: "", weight: "" });
          fetchCartonTypes();
        }
      }
    } catch (error) {
      console.error("Error adding carton:", error);
    } finally {
      setLoading(false);
    }
  };

  // إضافة شيفت
  const handleAddShift = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/hr/storeShift",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...shiftForm,
            late_after: parseInt(shiftForm.late_after),
            work_hours: parseInt(shiftForm.work_hours),
            is_night: shiftForm.is_night ? 1 : 0,
          }),
        }
      );

      if (response.ok) {
        const result = await response.json();
        if (result.status) {
          setSuccess(true);
          setOpen5(false);
          setShiftForm({
            name: "",
            start_time: "",
            end_time: "",
            late_after: "",
            work_hours: "",
            is_night: false,
          });
          fetchShifts();
        }
      }
    } catch (error) {
      console.error("Error adding shift:", error);
    } finally {
      setLoading(false);
    }
  };

  // حذف عنصر
  const handleDelete = async () => {
    if (!selectedItem) return;

    setLoading(true);

    let url = "";
    const { type, id } = selectedItem;

  switch (type) {
  case "shift":
    url = `https://backendthree.mansourpack.com/api/hr/destroyShift/${id}`;
    break;
  case "unit":
    url = `https://backendthree.mansourpack.com/api/item/unit/destroy/${id}`;
    break;
  case "department":
    url = `https://backendthree.mansourpack.com/api/item/department/destroy/${id}`;
    break;
  case "carton":
    url = `https://backendthree.mansourpack.com/api/cartonType/delete/${id}`;
    break;
  case "penalty":
    url = `https://backendthree.mansourpack.com/api/hr/late/destroyShift/${id}`;
    break;
  case "cashbox": // أضف هذا
    url = `https://backendthree.mansourpack.com/api/cash-box/destroy/${id}`;
    break;
  default:
    return;
}

    try {
      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const result = await response.json();
        if (result.status) {
          setSuccess(true);
          setOpenDelete(false);

          // تحديث البيانات بعد الحذف
          switch (type) {
            case "shift":
              fetchShifts();
              break;
            case "unit":
              fetchUnits();
              break;
            case "department":
              fetchDepartments();
              break;
            case "carton":
              fetchCartonTypes();
              break;
            case "penalty":
              if (selectedShiftForPenalties) {
                fetchPenalties(selectedShiftForPenalties.id);
              }
              break;
          }
        }
      }
    } catch (error) {
      console.error("Error deleting item:", error);
    } finally {
      setLoading(false);
      setSelectedItem(null);
    }
  };

  // عرض جزاءات الشيفت
  const handleShowPenalties = (shift) => {
    setSelectedShiftForPenalties(shift);
    fetchPenalties(shift.id);
    setOpen6(true);
  };


const cashBoxColumns = [
  { label: "#", key: "index" },
  { label: "اسم الحساب", key: "name" },
  { label: "النوع", key: "type" },
  { label: "الرصيد الافتتاحي", key: "initial_balance" },
  { label: "الرصيد الحالي", key: "current_balance" },
  { label: "تاريخ الإنشاء", key: "created_at" },
];

const cashBoxActions = [
  (row) => (
    <span
      onClick={() => {
        setSelectedItem({ type: "cashbox", id: row.id });
        setOpenDelete(true);
      }}
      style={{ cursor: "pointer", color: "red" }}
    >
      <DeleteIcon />
    </span>
  ),
];


  // إعداد الأعمدة
  const shiftColumns = [
    { label: "#", key: "index" },
    { label: "اسم الشيفت", key: "name" },
    { label: "وقت البداية", key: "start_time" },
    { label: "وقت النهاية", key: "end_time" },
    { label: "وقت التأخير المسموح", key: "late_after" },
    { label: "ساعات العمل", key: "work_hours" },
    { label: "نوع الوردية", key: "is_night" },
    { label: "تاريخ الإنشاء", key: "created_at" },
  ];

  const unitColumns = [
    { label: "#", key: "index" },
    { label: "اسم الوحدة", key: "name" },
    { label: "تاريخ الإنشاء", key: "created_at" },
  ];

  const departmentColumns = [
    { label: "#", key: "index" },
    { label: "اسم القسم", key: "name" },
    { label: "تاريخ الإنشاء", key: "created_at" },
  ];

  const cartonColumns = [
    { label: "#", key: "index" },
    { label: "اسم الكرتونة", key: "name" },
    { label: "الوزن", key: "weight" },
    { label: "تاريخ الإنشاء", key: "created_at" },
  ];

  const penaltyColumns = [
    { label: "#", key: "index" },
    { label: "من دقيقة", key: "from_minute" },
    { label: "إلى دقيقة", key: "to_minute" },
    { label: "نوع الجزاء", key: "type" },
    { label: "المبلغ", key: "amount" },
    { label: "تاريخ الإنشاء", key: "created_at" },
  ];

  // إعداد الإجراءات
  const shiftActions = [
    (row) => (
      <div className="action-buttons">
        <button
          className="small-button blue"
          onClick={() => handleShowPenalties(row)}
        >
          عرض الجزاءات
        </button>
        <span
          onClick={() => {
            setSelectedItem({ type: "shift", id: row.id });
            setOpenDelete(true);
          }}
          style={{ cursor: "pointer", color: "red", marginRight: "10px" }}
        >
          <DeleteIcon />
        </span>
      </div>
    ),
  ];

  const unitActions = [
    (row) => (
      <span
        onClick={() => {
          setSelectedItem({ type: "unit", id: row.id });
          setOpenDelete(true);
        }}
        style={{ cursor: "pointer", color: "red" }}
      >
        <DeleteIcon />
      </span>
    ),
  ];

  const departmentActions = [
    (row) => (
      <span
        onClick={() => {
          setSelectedItem({ type: "department", id: row.id });
          setOpenDelete(true);
        }}
        style={{ cursor: "pointer", color: "red" }}
      >
        <DeleteIcon />
      </span>
    ),
  ];

  const cartonActions = [
    (row) => (
      <span
        onClick={() => {
          setSelectedItem({ type: "carton", id: row.id });
          setOpenDelete(true);
        }}
        style={{ cursor: "pointer", color: "red" }}
      >
        <DeleteIcon />
      </span>
    ),
  ];

  const penaltyActions = [
    (row) => (
      <span
        onClick={() => {
          setSelectedItem({ type: "penalty", id: row.id });
          setOpenDelete(true);
        }}
        style={{ cursor: "pointer", color: "red" }}
      >
        <DeleteIcon />
      </span>
    ),
  ];

  // تحضير البيانات مع index
  const shiftsData = shifts.map((item, index) => ({
    index: index + 1,
    ...item,
    is_night: item.is_night ? "ليلي" : "نهاري",
  }));

  const unitsData = units.map((item, index) => ({
    index: index + 1,
    ...item,
  }));

  const departmentsData = departments.map((item, index) => ({
    index: index + 1,
    ...item,
  }));

  const cartonData = cartonTypes.map((item, index) => ({
    index: index + 1,
    ...item,
  }));

  const penaltiesData = penalties.map((item, index) => ({
    index: index + 1,
    ...item,
  }));

  const cashBoxesData = cashBoxes.map((item, index) => ({
  index: index + 1,
  ...item
}));
  return (
    <div className="homep">
      {/* <SideBar />
      <NavNotification /> */}
      <Layout />
      <Operations
        title="الاعدادات"
        icon={<SettingsIcon />}
        actions={
          <>
            <div className="towbuuton">
              <button
                className="buttonglobal bluebutton"
                onClick={() => setOpen1(true)}
              >
                إضافة جزاءات
              </button>
              <button
                className="buttonglobal redc"
                onClick={() => setOpen2(true)}
              >
                اضافة وحدة
              </button>
            </div>
            <div className="towbuuton">
              <button
                className="buttonglobal orange"
                onClick={() => setOpen3(true)}
              >
                اضافة قسم
              </button>
              <button
                className="buttonglobal yellow"
                onClick={() => setOpen4(true)}
              >
                اضافة كرتونة
              </button>
            </div>
            <div className="towbuuton">

            <button
              className="buttonglobal banfseg"
              onClick={() => setOpen7(true)}
            >
              فتح حساب
            </button>       
            <button
              className="buttonglobal bluebutton"
              onClick={() => setOpen5(true)}
            >
              إضافة شيفتات
            </button>
            </div>
          </>
        }
        filters={<></>}
      />

      {/* فورم اضافة جزاءات */}
      <MainModal
        isOpen={open1}
        onClose={() => setOpen1(false)}
        title="إضافة جزاء"
        icon={<Add />}
      >
        <div>
          <form className="formcustmor" onSubmit={handleAddPenalty}>
            <div className="borderdiv full">
              <h6 className="titleform">معلومات الجزاء</h6>

              <label>الشيفت</label>
              <select
                value={penaltyForm.shift_id}
                onChange={(e) =>
                  setPenaltyForm({ ...penaltyForm, shift_id: e.target.value })
                }
                required
              >
                <option value="">اختر الشيفت</option>
                {shifts.map((shift) => (
                  <option key={shift.id} value={shift.id}>
                    {shift.name}
                  </option>
                ))}
              </select>

              <label>من دقيقة</label>
              <input
                type="number"
                value={penaltyForm.from_minute}
                onChange={(e) =>
                  setPenaltyForm({
                    ...penaltyForm,
                    from_minute: e.target.value,
                  })
                }
                required
              />

              <label>إلى دقيقة</label>
              <input
                type="number"
                value={penaltyForm.to_minute}
                onChange={(e) =>
                  setPenaltyForm({ ...penaltyForm, to_minute: e.target.value })
                }
                required
              />

              <label>المبلغ</label>
              <input
                type="number"
                step="0.01"
                value={penaltyForm.amount}
                onChange={(e) =>
                  setPenaltyForm({ ...penaltyForm, amount: e.target.value })
                }
                required
              />

              <input type="hidden" value="fixed" readOnly />
            </div>
            <button
              className="buttonglobal redc"
              type="submit"
              disabled={loading}
            >
              {loading ? "جاري الإضافة..." : "إضافة"}
            </button>
          </form>
        </div>
      </MainModal>

      {/* فورم اضافة وحدة */}
      <MainModal
        isOpen={open2}
        onClose={() => setOpen2(false)}
        title="إضافة وحدة"
        icon={<Add />}
      >
        <div>
          <form className="formcustmor" onSubmit={handleAddUnit}>
            <div className="borderdiv full">
              <label>اسم الوحدة</label>
              <input
                type="text"
                value={unitForm.name}
                onChange={(e) =>
                  setUnitForm({ ...unitForm, name: e.target.value })
                }
                required
              />
            </div>
            <button
              className="buttonglobal bluebutton"
              type="submit"
              disabled={loading}
            >
              {loading ? "جاري الإضافة..." : "إضافة"}
            </button>
          </form>
        </div>
      </MainModal>

      {/* فورم اضافة قسم */}
      <MainModal
        isOpen={open3}
        onClose={() => setOpen3(false)}
        title="إضافة قسم"
        icon={<Add />}
      >
        <div>
          <form className="formcustmor" onSubmit={handleAddDepartment}>
            <div className="borderdiv full">
              <label>اسم القسم</label>
              <input
                type="text"
                value={departmentForm.name}
                onChange={(e) =>
                  setDepartmentForm({ ...departmentForm, name: e.target.value })
                }
                required
              />
            </div>
            <button
              className="buttonglobal bluebutton"
              type="submit"
              disabled={loading}
            >
              {loading ? "جاري الإضافة..." : "إضافة"}
            </button>
          </form>
        </div>
      </MainModal>

      {/* فورم اضافة كرتونة */}
      <MainModal
        isOpen={open4}
        onClose={() => setOpen4(false)}
        title="إضافة كرتونة"
        icon={<Add />}
      >
        <div>
          <form className="formcustmor" onSubmit={handleAddCarton}>
            <div className="borderdiv full">
              <label>اسم الكرتونة</label>
              <input
                type="text"
                value={cartonForm.name}
                onChange={(e) =>
                  setCartonForm({ ...cartonForm, name: e.target.value })
                }
                required
              />

              <label>الوزن</label>
              <input
                type="number"
                step="0.01"
                value={cartonForm.weight}
                onChange={(e) =>
                  setCartonForm({ ...cartonForm, weight: e.target.value })
                }
                required
              />
            </div>
            <button
              className="buttonglobal bluebutton"
              type="submit"
              disabled={loading}
            >
              {loading ? "جاري الإضافة..." : "إضافة"}
            </button>
          </form>
        </div>
      </MainModal>

      {/* فورم اضافة شيفتات */}
      <MainModal
        isOpen={open5}
        onClose={() => setOpen5(false)}
        title="إضافة شيفتات"
        icon={<Add />}
      >
        <div>
          <form className="formcustmor" onSubmit={handleAddShift}>
            <div className="borderdiv full">
              <label>اسم الشيفت</label>
              <input
                type="text"
                value={shiftForm.name}
                onChange={(e) =>
                  setShiftForm({ ...shiftForm, name: e.target.value })
                }
                required
              />

              <label>وقت البداية</label>
              <input
                type="time"
                value={shiftForm.start_time}
                onChange={(e) =>
                  setShiftForm({ ...shiftForm, start_time: e.target.value })
                }
                required
              />

              <label>وقت النهاية</label>
              <input
                type="time"
                value={shiftForm.end_time}
                onChange={(e) =>
                  setShiftForm({ ...shiftForm, end_time: e.target.value })
                }
                required
              />

              <label>وقت التأخير المسموح (دقائق)</label>
              <input
                type="number"
                value={shiftForm.late_after}
                onChange={(e) =>
                  setShiftForm({ ...shiftForm, late_after: e.target.value })
                }
                required
              />

              <label>ساعات العمل</label>
              <input
                type="number"
                value={shiftForm.work_hours}
                onChange={(e) =>
                  setShiftForm({ ...shiftForm, work_hours: e.target.value })
                }
                required
              />
<label
  style={{
    display: "flex",
    alignItems: "center",
    gap: "6px",             // المسافة بين الكلمة والشيك
    cursor: "pointer",
    flexDirection: "row-reverse", // الكلمة تظهر قبل الشيك
    justifyContent: "flex-end",
  }}
>
  <span style={{ lineHeight: "16px" }}>وردية ليلية</span>
  <input
    type="checkbox"
    checked={shiftForm.is_night}
    onChange={(e) =>
      setShiftForm({ ...shiftForm, is_night: e.target.checked })
    }
    style={{
      margin: 0,        // إزالة أي margin افتراضي
      width: "16px",    // حجم الشيك صغير وجميل
      height: "16px",
    }}
  />
</label>



            </div>
            <button
              className="buttonglobal bluebutton"
              type="submit"
              disabled={loading}
            >
              {loading ? "جاري الإضافة..." : "إضافة"}
            </button>
          </form>
        </div>
      </MainModal>

      {/* عرض جزاءات الشيفت */}
      <MainModal
        isOpen={open6}
        onClose={() => {
          setOpen6(false);
          setSelectedShiftForPenalties(null);
          setPenalties([]);
        }}
        title={`جزاءات شيفت: ${selectedShiftForPenalties?.name || ""}`}
        icon={<Add />}
      >
        <div>
          <div className="penalty-info">
            <p>
              <strong>الشيفت:</strong> {selectedShiftForPenalties?.name}
            </p>
          </div>

          {penalties.length > 0 ? (
            <TableView
              tableId="penalties-table"
              columns={penaltyColumns}
              data={penaltiesData}
              page={1}
              total={penalties.length}
              limit={10}
              onPageChange={() => {}}
              actions={penaltyActions}
            />
          ) : (
            <div className="no-data">
              <p>لا توجد جزاءات مضافة لهذا الشيفت</p>
            </div>
          )}

          <div className="modal-actions">
            <button
              className="buttonglobal bluebutton"
              onClick={() => {
                setOpen6(false);
                setOpen1(true);
              }}
            >
              إضافة جزاء جديد
            </button>
          </div>
        </div>
      </MainModal>


    {/* فورم فتح حساب  */}
{/* فورم فتح حساب */}
<MainModal
  isOpen={open7}
  onClose={() => {
    setOpen7(false);
    setCashBoxForm({
      name: "",
      type: "cash_box",
      initial_balance: ""
    });
  }}
  title={"فتح حساب"}
  icon={<Add />}
>
  <div>
    <form className="formcustmor" onSubmit={handleAddCashBox}>
      <div className="borderdiv full">
        <label>اسم الحساب</label>
        <input
          type="text"
          value={cashBoxForm.name}
          onChange={(e) =>
            setCashBoxForm({ ...cashBoxForm, name: e.target.value })
          }
          required
        />

        <label>النوع</label>
        <select
          value={cashBoxForm.type}
          onChange={(e) =>
            setCashBoxForm({ ...cashBoxForm, type: e.target.value })
          }
          required
        >
          <option value="cash_box">صندوق نقدي</option>
          <option value="bank_account">حساب بنكي</option>
        </select>

        <label>الرصيد الافتتاحي</label>
        <input
          type="number"
          step="0.01"
          value={cashBoxForm.initial_balance}
          onChange={(e) =>
            setCashBoxForm({ ...cashBoxForm, initial_balance: e.target.value })
          }
          required
        />
      </div>
      <button
        className="buttonglobal bluebutton"
        type="submit"
        disabled={loading}
      >
        {loading ? "جاري الإضافة..." : "إضافة"}
      </button>
    </form>
  </div>
</MainModal>
      {success && <Success onClose={() => setSuccess(false)} />}

{/* جدول الحسابات */}
<div className="Gside">
  <h3>الحسابات</h3>
</div>
<TableView
  tableId="cashboxes-table"
  columns={cashBoxColumns}
  data={cashBoxesData.slice(
    (pageCashBoxes - 1) * limit,
    pageCashBoxes * limit
  )}
  page={pageCashBoxes}
  total={cashBoxesData.length}
  limit={limit}
  onPageChange={setPageCashBoxes}
  actions={cashBoxActions}
/>

      {/* جدول الشيفتات */}
      <div className="Gside">
        <h3>الشيفتات</h3>
      </div>
      <TableView
        tableId="shifts-table"
        columns={shiftColumns}
        data={shiftsData.slice((pageShifts - 1) * limit, pageShifts * limit)}
        page={pageShifts}
        total={shiftsData.length}
        limit={limit}
        onPageChange={setPageShifts}
        actions={shiftActions}
      />

      {/* جدول الوحدات */}
      <div className="Gside">
        <h3>الوحدات</h3>
      </div>
      <TableView
        tableId="units-table"
        columns={unitColumns}
        data={unitsData.slice((pageUnits - 1) * limit, pageUnits * limit)}
        page={pageUnits}
        total={unitsData.length}
        limit={limit}
        onPageChange={setPageUnits}
        actions={unitActions}
      />

      {/* جدول الأقسام */}
      <div className="Gside">
        <h3>الأقسام</h3>
      </div>
      <TableView
        tableId="departments-table"
        columns={departmentColumns}
        data={departmentsData.slice(
          (pageDepartments - 1) * limit,
          pageDepartments * limit
        )}
        page={pageDepartments}
        total={departmentsData.length}
        limit={limit}
        onPageChange={setPageDepartments}
        actions={departmentActions}
      />

      {/* جدول الكراتين */}
      <div className="Gside">
        <h3>أنواع الكراتين</h3>
      </div>
      <TableView
        tableId="cartons-table"
        columns={cartonColumns}
        data={cartonData.slice(
          (pageDepartments - 1) * limit,
          pageDepartments * limit
        )}
        page={pageDepartments}
        total={cartonData.length}
        limit={limit}
        onPageChange={setPageDepartments}
        actions={cartonActions}
      />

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

export default Settings;
