import "./css/Pages.css";
import { useState, useEffect } from "react";
import SideBar from "../components/SideBar";
import NavNotification from "../components/NavNotification";
import Targetnumbers from "../components/Targetnumbers";
import Operations from "../components/Operations";
import Success from "../components/Subcomponents/Success";
import TableView from "../components/Subcomponents/TableView";
import Delete from "./../components/Subcomponents/Delete";

import {
  ShopIcon,
  ClearIcon,
  NumberCategoryIcon,
  Add,
  StoreIcon,
  UploadIcon,
  DeleteIcon,
  EdittIcon,
  EyeeIcon,
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
import ItemCardsView from "../components/Subcomponents/ItemCardsView";
const Store = () => {
  /*form adding*/
  const token = localStorage.getItem("token");

  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);

  const [departments, setDepartments] = useState([]);
  const [units, setUnits] = useState([]);

  const [openDelete, setOpenDelete] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  /**********************************************************************************Department*/
  useEffect(() => {
    fetch("https://backendtwo.mansourpack.com/api/item/department/index", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) setDepartments(data.data);
      })
      .catch((err) => console.log(err));
  }, []);

  /***********************************************************************unit*/
  useEffect(() => {
    fetch("https://backendtwo.mansourpack.com/api/item/unit/index", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) setUnits(data.data);
      })
      .catch((err) => console.log(err));
  }, []);

  /*********************************************************************add item*/
  const [name, setName] = useState("");
  const [department, setDepartment] = useState(""); // اختياري
  const [unit, setUnit] = useState("");
  const [stock, setStock] = useState("");
  const [minStock, setMinStock] = useState("");
  const [availableWeight, setAvailableWeight] = useState("");
  const [minAvailableWeight, setMinAvailableWeight] = useState("");
  const [images, setImages] = useState([]);
  const [success, setSuccess] = useState(false);
  const [preview, setPreview] = useState([]);
  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    setPreview(files.map((f) => URL.createObjectURL(f)));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    // formData.append("unit", unit);
    formData.append("stock", stock);
    formData.append("min_stock", minStock);
    formData.append("available_weight", availableWeight);
    formData.append("min_available_weight", minAvailableWeight);
    if (department !== "") formData.append("department_id", department);
    if (unit !== "") formData.append("unit", unit);
    images.forEach((img) => formData.append("images[]", img));

    fetch("https://backendtwo.mansourpack.com/api/item/store", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 2000);
        fetchItems(); // ← تحديث القائمة
      })
      .catch((err) => console.log(err));
  };

  /*تحميل الداتا من api */
  const fetchItems = async () => {
    try {
      const res = await fetch(
        "https://backendtwo.mansourpack.com/api/item/index",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (data.status) {
        const newItems = data.data.map((item) => {
          const status = item.stock < item.min_stock ? "مطلوب" : "جيد";

          const unitName =
            units.find((u) => u.id == item.unit)?.name || item.unit;

          const departmentName =
            departments.find((d) => d.id === item.department_id)?.name || "-";

          return {
            ...item,
            status,
            unit_name: unitName,
            department_name: departmentName,
          };
        });

        setItems(newItems);
        setFilteredItems(newItems);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (units.length && departments.length) {
      fetchItems();
    }
  }, [units, departments]);

  const targetData = [
    {
      icon: ShopIcon,
      title: "عدد الاصناف",
      number: 45582,
      change: 12.5,
      isIncrease: true,
    },
    {
      icon: NumberCategoryIcon,
      title: "عدد الاصناف المطلوبة",
      number: 12345,
      change: 5.2,
      isIncrease: false,
    },
  ];
  const [open, setOpen] = useState(false);

  /*فلتر*/
  // FILTERS
  const [page, setPage] = useState(1);
  const limit = 10;
  const [filters, setFilters] = useState({
    name: "",
    status: "",
    date: "",
  });

  useEffect(() => {
    const result = items.filter((item) => {
      const matchName = item.name.includes(filters.name);
      const matchStatus = filters.status
        ? item.status === filters.status
        : true;
      const matchDate = filters.date
        ? item.created_at.startsWith(filters.date)
        : true;

      return matchName && matchStatus && matchDate;
    });

    setFilteredItems(result);
  }, [filters, items]);

  /******************************************************table*/
  const [showTable, setShowTable] = useState(true);
  const columns = [
    { label: "#", key: "index" },
    { label: "الصنف", key: "name" },
    { label: "المخزون", key: "stock" },
    { label: "الوحدة", key: "unit_name" },
    { label: "القسم", key: "department_name" },
    { label: "الوزن المتوفر", key: "available_weight" },
    { label: "الحد الأدنى", key: "min_stock" },
    {
      label: "الحالة",
      key: "status",
      render: (value) => (
        <span
          style={{
            padding: "5px 10px",
            borderRadius: "8px",
            background: value === "مطلوب" ? "#ff000033" : "#00aa0044",
            color: value === "مطلوب" ? "red" : "green",
            fontWeight: "bold",
          }}
        >
          {value}
        </span>
      ),
    },
    { label: "تاريخ الإضافة", key: "created_at" },
  ];

  /*الحذف*/
  const handleDelete = async () => {
    if (!selectedItem) return;

    try {
      const res = await fetch(
        `https://backendtwo.mansourpack.com/api/item/destroy/${selectedItem.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.ok) {
        setOpenDelete(false);
        fetchItems(); // ← تحديث القائمة
      }
    } catch (err) {
      console.log(err);
    }
  };

  // const actions = [
  //   (row) => (
  //     <span
  //     onClick={async () => {
  //       const details = await fetchUserDetails(row.id);
  //       setSelectedUser(details);
  //       setOpenEdit(true);
  //     }}
  //     >
  //       <EdittIcon style={{ cursor: "pointer" }} />
  //     </span>
  //   ),

  //   (row) => (
  //     <span
  //       onClick={() => {
  //         setSelectedItem(row);
  //         setOpenDelete(true);
  //       }}
  //     >
  //       <DeleteIcon style={{ cursor: "pointer", color: "red" }} />
  //     </span>
  //   ),
  // ];
  const actions = [
    (row) => (
      <span>
        <EyeeIcon style={{ cursor: "pointer" }} />
      </span>
    ),

    (row) => (
      <span>
        <EdittIcon style={{ cursor: "pointer" }} />
      </span>
    ),

    (row) => (
      <span
        onClick={() => {
          setSelectedItem(row);
          setOpenDelete(true);
        }}
      >
        <DeleteIcon style={{ cursor: "pointer", color: "red" }} />
      </span>
    ),
  ];

  return (
    <div>
      <SideBar />
      <NavNotification showTable={showTable} setShowTable={setShowTable} />
      <Targetnumbers targets={targetData} />
      <Operations
        title="قائمة الاصناف في المخزن"
        icon={<StoreIcon />}
        actions={
          <>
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
                <label>الصنف</label>
                <input
                  type="text"
                  placeholder="ابحث"
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, name: e.target.value }))
                  }
                />
              </div>

              <div className="filter">
                <label>الحالة</label>
                <select
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, status: e.target.value }))
                  }
                >
                  <option value="">الكل</option>
                  <option value="جيد">جيد</option>
                  <option value="مطلوب">مطلوب</option>
                </select>
              </div>

              <div className="filter">
                <label>تاريخ الإضافة</label>
                <input
                  type="date"
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, date: e.target.value }))
                  }
                />
              </div>
            </div>

            <div className="SC">
              <button
                style={{ backgroundColor: "#62b7e5" }}
                className="operabut"
                onClick={() => {
                  setFilters({ name: "", status: "", date: "" });
                  setFilteredItems(items);
                }}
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
          data={filteredItems.slice((page - 1) * limit, page * limit)}
          page={page}
          total={filteredItems.length}
          limit={limit}
          onPageChange={(p) => setPage(p)}
          actions={actions}
        />
      ) : (
        <ItemCardsView
          data={filteredItems.slice((page - 1) * limit, page * limit)}
          columns={columns}
          actions={actions}
        />
      )}

      <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="إضافة صنف جديد"
        icon={<Add />}
      >
        {/* فورم العميل */}
        <div>
          <form className="formcustmor" onSubmit={handleSubmit}>
            <div className="borderdiv full">
              <h6 className="titleform">معلومات الصنف</h6>

              <label>اسم الصنف</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <label>
                القسم <span>(اختياري)</span>
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <option value="">اختر القسم</option>
                {departments.map((dep) => (
                  <option key={dep.id} value={dep.id}>
                    {dep.name}
                  </option>
                ))}
              </select>

              <label>الوحدة</label>
              <select value={unit} onChange={(e) => setUnit(e.target.value)}>
                <option value="">اختر الوحدة</option>
                {units.map((uni) => (
                  <option key={uni.id} value={uni.id}>
                    {uni.name}
                  </option>
                ))}
              </select>

              <label>المخزون</label>
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
              />

              <label>الحد الأدنى</label>
              <input
                type="number"
                value={minStock}
                onChange={(e) => setMinStock(e.target.value)}
              />

              <label>الوزن المتوفر</label>
              <input
                type="number"
                value={availableWeight}
                onChange={(e) => setAvailableWeight(e.target.value)}
              />

              <label>الحد الأدنى للوزن المتوفر</label>
              <input
                type="number"
                value={minAvailableWeight}
                onChange={(e) => setMinAvailableWeight(e.target.value)}
              />

              <div className="upload-container">
                <label className="upload-label">
                  الصور <span>(اختياري)</span>
                </label>

                <div className="dropzone">
                  <input
                    type="file"
                    accept="image/png, image/jpeg, application/pdf"
                    className="file-input"
                    onChange={handleImages}
                  />

                  <div className="dropzone-content">
                    {/* عرض الصورة هنا */}
                    {preview && (
                      <img
                        src={preview}
                        alt="preview"
                        style={{
                          width: "120px",
                          marginTop: "10px",
                          borderRadius: "8px",
                        }}
                      />
                    )}

                    <span>يرجى رفع المرفقات بصيغة PNG أو JPG أو PDF.</span>
                    <span className="upload-icon">
                      <UploadIcon />
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <button className="buttonglobal bluebutton" type="submit">
              إضافة
            </button>
          </form>
          {success && <Success />}
        </div>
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

export default Store;
