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
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
import ItemCardsView from "../components/Subcomponents/ItemCardsView";
import SuccessEdite from "./../components/Subcomponents/SuccessEdite";
import Layout from "../components/Layout";
const Store = () => {
  /*form adding*/
  const token = localStorage.getItem("token");
  const [successedit, setSuccessEdit] = useState(false);

  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);

  const [departments, setDepartments] = useState([]);
  const [units, setUnits] = useState([]);

  const [openDelete, setOpenDelete] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  /**********************************************************************************Department*/
  useEffect(() => {
    fetch("https://backendthree.mansourpack.com/api/item/department/index", {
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
    fetch("https://backendthree.mansourpack.com/api/item/unit/index", {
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

    fetch("https://backendthree.mansourpack.com/api/item/store", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 2000);
        fetchSummary();

        fetchItems(); // ← تحديث القائمة
      })
      .catch((err) => console.log(err));
  };

  /*سحب التقارير*/
  const [totalCount, setTotalCount] = useState(0);
  const [goodCount, setGoodCount] = useState(0);

  const fetchSummary = async () => {
    try {
      const res = await fetch(
        "https://backendthree.mansourpack.com/api/item/index",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await res.json();

      if (data.status) {
        setTotalCount(data.total_count);
        setGoodCount(data.good_count);
      }
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    fetchSummary();
  }, []);
  const targetData = [
    {
      icon: ShopIcon,
      title: "عدد الاصناف",
      stats: [{ label: "العدد", value: totalCount }],
    },
    {
      icon: NumberCategoryIcon,
      title: "عدد الاصناف المطلوبة",
      stats: [{ label: "العدد", value: goodCount }],
    },
  ];
  const [open, setOpen] = useState(false);

  /*تحميل الداتا من api */
  const IMAGE_BASE_URL = "https://backendthree.mansourpack.com/";

  const fetchItems = async () => {
    try {
      const res = await fetch(
        "https://backendthree.mansourpack.com/api/item/index",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (data.status) {
        const newItems = data.data.map((item, index) => {
          const unitName = units.find((u) => u.id == item.unit)?.name || "-";

          const departmentName =
            departments.find((d) => d.id === item.department_id)?.name || "-";

          return {
            ...item,
            index: index + 1,
            status: item.status, // ✅ من الـ API مباشرة
            unit_name: unitName,
            department_name: departmentName,
            // ✅ الصورة
            image:
              item.images && item.images.length > 0
                ? IMAGE_BASE_URL + item.images[0].image_path
                : null,

            created_at: item.created_at.split("T")[0],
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
      fetchSummary();
    }
  }, [units, departments]);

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
    {
      label: "الصورة",
      key: "image",
      render: (value) =>
        value ? (
          <img
            src={value}
            alt="item"
            style={{
              width: "100px",
              height: "100px",
              objectFit: "cover",
              borderRadius: "8px",
              border: "1px solid #ddd",
            }}
          />
        ) : (
          <span>—</span>
        ),
    },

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
        `https://backendthree.mansourpack.com/api/item/destroy/${selectedItem.id}`,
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

  /*التعديل*/
  const [openEdit, setOpenEdit] = useState(false);
  const handleUpdateItem = async () => {
    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("name", selectedItem.name);
    formData.append("stock", selectedItem.stock);
    formData.append("min_stock", selectedItem.min_stock);
    formData.append("unit", selectedItem.unit);
    formData.append("department_id", selectedItem.department_id);

    // لو فيه صور جديدة
    // images.forEach(img => formData.append("images[]", img));

    await fetch(
      `https://backendthree.mansourpack.com/api/item/update/${selectedItem.id}`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` }, // لا تضع Content-Type عند FormData
        body: formData,
      }
    );

    fetchItems(); // تحديث الجدول بعد التعديل
    fetchSummary();
    setSuccessEdit(true);
    setOpenEdit(false); // إغلاق الـ modal
  };

  const actions = [
    (row) => (
      <span
        onClick={() => {
          setSelectedItem(row); // حفظ بيانات الصنف المحدد
          setOpenEdit(true); // فتح الـ modal
        }}
      >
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
  /*التحويل بين الكارد والجدول*/
  const [viewMode, setViewMode] = useState("table"); // <-- table أو card
  const handleToggleView = () => {
    setViewMode(viewMode === "table" ? "card" : "table");
    setShowTable(!showTable);
  };
  return (
    <div>
<Layout/>
      <Targetnumbers targets={targetData} />
      <Operations
        tableData={filteredItems.slice((page - 1) * limit, page * limit)}
        columns={columns}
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
            <button className="buttonglobal banfseg" onClick={handleToggleView}>
              {viewMode === "table" ? "عرض كروت" : "عرض جدول"}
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

      {/* Edit POPUP */}
      <MainModal
        isOpen={openEdit}
        onClose={() => setOpenEdit(false)}
        title="تعديل الصنف"
      >
        {selectedItem && (
          <>
            <form className="formcustmor">
              <label>اسم الصنف</label>
              <input
                value={selectedItem.name}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, name: e.target.value })
                }
              />

              <label>المخزون</label>
              <input
                type="number"
                value={selectedItem.stock}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, stock: e.target.value })
                }
              />

              <label>الحد الأدنى</label>
              <input
                type="number"
                value={selectedItem.min_stock}
                onChange={(e) =>
                  setSelectedItem({
                    ...selectedItem,
                    min_stock: e.target.value,
                  })
                }
              />

              <label>الوحدة</label>
              <select
                value={selectedItem.unit}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, unit: e.target.value })
                }
              >
                {units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>

              <label>القسم</label>
              <select
                value={selectedItem.department_id}
                onChange={(e) =>
                  setSelectedItem({
                    ...selectedItem,
                    department_id: e.target.value,
                  })
                }
              >
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </form>
            <button
              className="buttonglobal bluebutton"
              onClick={handleUpdateItem}
            >
              حفظ التعديلات
            </button>
          </>
        )}
      </MainModal>
      {successedit && <SuccessEdite />}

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
