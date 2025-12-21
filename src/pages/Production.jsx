import "./css/Pages.css";
import { useState, useEffect } from "react";
import SideBar from "./../components/SideBar";
import NavNotification from "./../components/NavNotification";
import Operations from "./../components/Operations";
import Layout from "../components/Layout";

import {
  ClearIcon,
  Add,
  ProductionIcon,
  EdittIcon,
  formatDateTim,
} from "../components/icons/icons";
import Success from "../components/Subcomponents/Success";
/*MainModel*/
import MainModal from "../components/MainModelP";
import TableView from "./../components/Subcomponents/TableView";
import Delete from "./../components/Subcomponents/Delete";
import ProductionCard from "./../components/Subcomponents/ProductionCard";
import SuccessEdite from "./../components/Subcomponents/SuccessEdite";

const Production = () => {
  const [open, setOpen] = useState(false);

  // STATE
  const [items, setItems] = useState([]);
  const [cartonTypes, setCartonTypes] = useState([]);
  const [productionList, setProductionList] = useState([]);

  const [itemId, setItemId] = useState("");
  const [cartonTypeId, setCartonTypeId] = useState("");
  const [count, setCount] = useState("");
  const token = localStorage.getItem("token");
  const [pulledWeight, setPulledWeight] = useState("");
  const [success, setSuccess] = useState(false);
  const [filteredItems, setFilteredItems] = useState([]);

  const [selectedItem, setSelectedItem] = useState(null);
  const [openEdit, setOpenEdit] = useState(false);
  const [successedit, setSuccessEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [showTable, setShowTable] = useState(true);
  const [viewMode, setViewMode] = useState("table"); // table أو card
  const [page, setPage] = useState(1);
  const limit = 10;

  // ACTIONS
  const actions = [
    (row) => (
      <span
        onClick={() => {
          setSelectedItem(row);
          setOpenEdit(true);
        }}
      >
        <EdittIcon style={{ cursor: "pointer" }} />
      </span>
    ),

    // (row) => (
    //   <span
    //     onClick={() => {
    //       setSelectedItem(row);
    //       setOpenDelete(true);
    //     }}
    //   >
    //     <DeleteIcon style={{ cursor: "pointer", color: "red" }} />
    //   </span>
    // ),
  ];

  const columns = [
    { label: "#", key: "id" },
    { label: "اسم الصنف", key: "item_name" },
    { label: "نوع الكرتونة", key: "carton_type_name" },
    { label: "الوزن المسحوب", key: "pulled_weight" },
    { label: "العدد", key: "count" },
    { label: "إجمالي الوزن", key: "total_weight" },
    { label: "التاريخ", key: "created_at" },
  ];

  // FETCH DATA
  const fetchProduction = () => {
    fetch("https://backendthree.mansourpack.com/api/production/index", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.data.map((p) => ({
          id: p.id,
          item_id: p.item_id,
          item_name: p.item.name,
          carton_type_id: p.carton_type_id,
          carton_type_name: p.carton_type.name,
          pulled_weight: p.pulled_weight,
          count: p.count,
          total_weight: p.total_weight,
          created_at: formatDateTim(p.created_at),
        }));
        setProductionList(formatted);
        setFilteredItems(formatted);
      })
      .catch(() => console.log("Error fetching production list"));
  };

  useEffect(() => {
    // items
    fetch("https://backendthree.mansourpack.com/api/item/index", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setItems(data.data))
      .catch(() => console.log("Error fetching items"));

    // carton types
    fetch("https://backendthree.mansourpack.com/api/cartonType/index", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setCartonTypes(data.data))
      .catch(() => console.log("Error fetching carton types"));

    // GET PRODUCTION LIST
    fetchProduction();
  }, []);

  // فلترة
  const [filters, setFilters] = useState({
    name: "",
    carton: "",
    date: "",
  });

  useEffect(() => {
    const result = productionList.filter((p) => {
      const matchName = p.item_name
        .toLowerCase()
        .includes(filters.name.toLowerCase());
      const matchCarton = p.carton_type_name
        .toLowerCase()
        .includes(filters.carton.toLowerCase());
      const matchDate = filters.date
        ? p.created_at.startsWith(filters.date)
        : true;
      return matchName && matchCarton && matchDate;
    });

    setFilteredItems(result);
  }, [filters, productionList]);

  // ADD
  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   fetch("https://backendthree.mansourpack.com/api/production/store", {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json",
  //       Authorization: `Bearer ${token}`,
  //     },
  //     body: JSON.stringify({
  //       item_id: itemId,
  //       carton_type_id: cartonTypeId,
  //       count: count,
  //       pulled_weight: pulledWeight,
  //     }),
  //   })
  //     .then(async (res) => {
  //       const data = await res.json();
  //       if (!res.ok) {
  //         alert("خطأ في الإدخال");
  //         return;
  //       }
  //       setSuccess(true);
  //       setOpen(false);
  //       setTimeout(() => setSuccess(false), 2000);
  //       fetchProduction();
  //     })
  //     .catch(() => alert("حدث خطأ أثناء الحفظ"));
  // };

  const handleSubmit = (e) => {
  e.preventDefault();

  fetch("https://backendthree.mansourpack.com/api/production/store", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      item_id: itemId,
      carton_type_id: cartonTypeId,
      count: count,
      pulled_weight: pulledWeight,
    }),
  })
    .then(async (res) => {
      const data = await res.json();
      if (!res.ok) {
        alert("خطأ في الإدخال");
        return;
      }
      setSuccess(true);
      
      // إعادة تعيين الفورم إلى قيم افتراضية
      resetForm();
      
      setTimeout(() => setSuccess(false), 2000);
      fetchProduction();
    })
    .catch(() => alert("حدث خطأ أثناء الحفظ"));
};

// دالة لإعادة تعيين الفورم
const resetForm = () => {
  setItemId(""); // أو القيمة الافتراضية التي تريدها
  setCartonTypeId(""); // أو القيمة الافتراضية
  setCount(""); // أو 0 أو القيمة الافتراضية
  setPulledWeight(""); // أو 0 أو القيمة الافتراضية
  
  // إذا كان هناك حقول إضافية، أضفها هنا
  // setField1("");
  // setField2("");
  // إلخ...
};
  // DELETE
  const handleDelete = async () => {
    if (!selectedItem) return;
    try {
      const res = await fetch(
        `https://backendthree.mansourpack.com/api/production/delete/${selectedItem.id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (res.ok) {
        setOpenDelete(false);
        fetchProduction();
      }
    } catch (err) {
      console.log(err);
    }
  };

  // UPDATE
  const handleUpdateItem = async () => {
    if (!selectedItem) return;
    try {
      const res = await fetch(
        `https://backendthree.mansourpack.com/api/production/update/${selectedItem.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            item_id: selectedItem.item_id,
            carton_type_id: selectedItem.carton_type_id,
            pulled_weight: selectedItem.pulled_weight,
            count: selectedItem.count,
          }),
        }
      );
      if (res.ok) {
        setSuccessEdit(true);
        setOpenEdit(false);
        fetchProduction();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleToggleView = () => {
    setViewMode(viewMode === "table" ? "card" : "table");
    setShowTable(!showTable);
  };

  return (
    <div>
      <Layout />
      <Operations
        tableData={filteredItems.slice((page - 1) * limit, page * limit)}
        columns={columns}
        title="قائمة الانتاج"
        icon={<ProductionIcon />}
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
                <label>اسم الصنف</label>
                <input
                  type="text"
                  placeholder="ابحث"
                  onChange={(e) =>
                    setFilters({ ...filters, name: e.target.value })
                  }
                />
              </div>

              <div className="filter">
                <label>نوع الكرتونة</label>
                <input
                  type="text"
                  placeholder="ابحث"
                  onChange={(e) =>
                    setFilters({ ...filters, carton: e.target.value })
                  }
                />
              </div>

              <div className="filter">
                <label>التاريخ</label>
                <input
                  type="date"
                  onChange={(e) =>
                    setFilters({ ...filters, date: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="SC">
              <button
                style={{ backgroundColor: "#62b7e5" }}
                className="operabut"
                onClick={() => setFilters({ name: "", carton: "", date: "" })}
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
        <ProductionCard
          data={filteredItems.slice((page - 1) * limit, page * limit)}
          columns={columns}
          actions={actions}
        />
      )}

      {/* ADD MODAL */}
      <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="إضافة تفاصيل الانتاج"
        icon={<Add />}
      >
        <div className="towform">
          <form className="formcustmor full" onSubmit={handleSubmit}>
            <div className="borderdiv">
              <h6 className="titleform">معلومات الانتاج</h6>

              <label>الصنف</label>
              <select
                value={itemId}
                onChange={(e) => setItemId(e.target.value)}
              >
                <option value="">اختار الصنف</option>
                {items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>

              <label>نوع الكرتونة</label>
              <select
                value={cartonTypeId}
                onChange={(e) => setCartonTypeId(e.target.value)}
              >
                <option value="">اختار النوع</option>
                {cartonTypes.map((carton) => (
                  <option key={carton.id} value={carton.id}>
                    {carton.name}
                  </option>
                ))}
              </select>

              <label>الوزن المسحوب</label>
              <input
                type="number"
                value={pulledWeight}
                onChange={(e) => setPulledWeight(e.target.value)}
                min="0"
                step="0.01"
              />

              <label>العدد</label>
              <input
                type="number"
                value={count}
                onChange={(e) => setCount(e.target.value)}
                min="1"
              />
            </div>

            <button className="buttonglobal bluebutton" type="submit">
              اضافة
            </button>
          </form>

          {success && <Success />}
        </div>
      </MainModal>

      {/* EDIT MODAL */}
      <MainModal
        isOpen={openEdit}
        onClose={() => setOpenEdit(false)}
        title="تعديل المنتج"
        icon={<EdittIcon />}
      >
        {selectedItem && (
          <>
            <form className="formcustmor">
              <label>الصنف</label>
              <select
                value={selectedItem.item_id}
                onChange={(e) =>
                  setSelectedItem({
                    ...selectedItem,
                    item_id: e.target.value,
                  })
                }
              >
                <option value="">اختار الصنف</option>
                {items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>

              <label>نوع الكرتونة</label>
              <select
                value={selectedItem.carton_type_id}
                onChange={(e) =>
                  setSelectedItem({
                    ...selectedItem,
                    carton_type_id: e.target.value,
                  })
                }
              >
                <option value="">اختار النوع</option>
                {cartonTypes.map((carton) => (
                  <option key={carton.id} value={carton.id}>
                    {carton.name}
                  </option>
                ))}
              </select>

              <label>الوزن المسحوب</label>
              <input
                type="number"
                value={selectedItem.pulled_weight}
                onChange={(e) =>
                  setSelectedItem({
                    ...selectedItem,
                    pulled_weight: e.target.value,
                  })
                }
                min="0"
                step="0.01"
              />

              <label>العدد</label>
              <input
                type="number"
                value={selectedItem.count}
                onChange={(e) =>
                  setSelectedItem({ ...selectedItem, count: e.target.value })
                }
                min="1"
              />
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

export default Production;
