import "./css/Pages.css";
import { useState, useEffect } from "react";
import Operations from "./../components/Operations";
import { ClearIcon, Add, ProductionIcon } from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
import { EdittIcon,  formatDateTim } from "./../components/icons/icons";
import TableView from "./../components/Subcomponents/TableView";
import SuccessEdite from "./../components/Subcomponents/SuccessEdite";
import Layout from "../components/Layout";

const OrderCustomer = () => {
  const [open, setOpen] = useState(false);
  const token = localStorage.getItem("token");
  const [success, setSuccess] = useState(false);

  /*+جلب الداتا + فلتر*/
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 10;

  const [filters, setFilters] = useState({
    name: "",
    client: "",
    date: "",
    status: "",
  });
  const fetchOrders = async () => {
    fetch("https://backendthree.mansourpack.com/api/orderdone/index", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        // لو data Array مباشرة يبقى تمام، لو Object خد المصفوفة اللي فيه
        const list = Array.isArray(data) ? data : data.data || [];
        setItems(list);
        setFilteredItems(list);
      })
      .catch((err) => console.log(err));
  };
  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    const result = items.filter((item) => {
      const matchName = filters.name ? item.name.includes(filters.name) : true;

      const matchClient = filters.client
        ? item.client_id.toString().includes(filters.client)
        : true;

      const matchDate =   formatDateTim(filters.date)
        ?   item.created_at.startsWith(filters.date)

        : true;

      const statusText =
        parseFloat(item.done_percentage) === 100
          ? "تم التنفيذ"
          : "جاري التنفيذ";

      const matchStatus = filters.status
        ? statusText.includes(filters.status)
        : true;

      return matchName && matchClient && matchDate && matchStatus;
    });

    setFilteredItems(result);
  }, [filters, items]);
  const clearFilters = () => {
    setFilters({
      name: "",
      client: "",
      date: "",
      status: "",
    });
  };

  const columns = [
    { label: "#", key: "index" },
    { label: "اسم الصنف", key: "name" },
    { label: "الوحدة", key: "unit" },
        // { label: "الوحدة", key: "unit",   render: (value) => unitMap[value] || value,},

    { label: "المخزون", key: "stock" },
    { label: "العدد المنجز", key: "stock_done" },
    { label: "الوزن المتاح", key: "available_weight" },
    { label: "الوزن المنجز", key: "available_weight_done" },
    // { label: "اسم العميل", key: "client_id" },
    { label: "نسبة الاستكمال", key: "done_percentage" },
    { label: "التاريخ", key: "created_at", render: (value) => formatDateTim(value) },
    {
      label: "حالة الطلب",
      key: "done_percentage",
      render: (value) => {
        // value هنا هو done_percentage للصف الحالي
        const statusText =
          parseFloat(value) === 100 ? "تم التنفيذ" : "جاري التنفيذ";

        return (
          <span
            style={{
              display: "inline-block",
              margin: "5px",
              padding: "5px 10px",
              borderRadius: "6px",
              color: "#fff",
              background: parseFloat(value) === 100 ? "#6ec1ff" : "#003f7f",
            }}
          >
            {statusText}
          </span>
        );
      },
    },
  ];
  const [selectedOrder, setSelectedOrder] = useState(null);

  const actions = [
    (row) => (
      <span
        onClick={() => {
          setSelectedOrder(row);
          setCompletedQty(row.stock_done || "");
          setCompletedWeight(row.available_weight_done || "");
          setOpen(true);
        }}
        style={{ cursor: "pointer" }}
      >
        <EdittIcon />
      </span>
    ),
  ];

  /*التعديل*/
  const [completedQty, setCompletedQty] = useState(""); // stock_done
  const [completedWeight, setCompletedWeight] = useState(""); // available_weight_done

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedOrder) {
      alert("لم يتم اختيار طلب للتعديل");
      return;
    }

    const payload = {
      stock_done: parseFloat(completedQty) || 0,
      available_weight_done: parseFloat(completedWeight) || 0,
    };

    try {
      const response = await fetch(
        `https://backendthree.mansourpack.com/api/orderdone/update/${selectedOrder.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      setSuccess(true);
      setOpen(false);
      setSelectedOrder(null);

      // ❗ لا نحدّث القائمة يدويًا
      // ❗ نرجع نجيبها من الـ API لأن done_percentage لازم تتحدث من السيرفر
      fetchOrders();

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert("حدث خطأ أثناء التحديث");
    }
  };

  return (
    <div>
      <Layout />
      <Operations
        tableData={filteredItems.slice((page - 1) * limit, page * limit)}
        columns={columns}
        title="قائمة الطلبات"
        icon={<ProductionIcon />}
        actions={
          <>
            {/* <button
              className="buttonglobal bluebutton"
              onClick={() => setOpen(true)}
            >
              إضافة جديد
            </button> */}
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
                  value={filters.name}
                  onChange={(e) =>
                    setFilters({ ...filters, name: e.target.value })
                  }
                />
              </div>

              {/* <div className="filter">
                <label>اسم العميل</label>
                <input
                  type="text"
                  placeholder="ابحث"
                  value={filters.client}
                  onChange={(e) =>
                    setFilters({ ...filters, client: e.target.value })
                  }
                />
              </div> */}

              <div className="filter">
                <label>تاريخ الطلب</label>
                <input
                  type="date"
                  value={filters.date}
                  onChange={(e) =>
                    setFilters({ ...filters, date: e.target.value })
                  }
                />
              </div>

              <div className="filter">
                <label>حالة الطلب</label>
                <input
                  type="text"
                  placeholder="جاري التنفيذ / تم التنفيذ"
                  value={filters.status}
                  onChange={(e) =>
                    setFilters({ ...filters, status: e.target.value })
                  }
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
      <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="تعديل الطلب"
        icon={<Add />}
      >
        <div className="divider"></div>
        <div className="towform">
          <form onSubmit={handleSubmit} className="formcustmor full">
            <div className="borderdiv">
              <h6 className="titleform">تحديث الطلب</h6>

              <label>العدد المنجز</label>
              <input
                type="number"
                value={completedQty}
                onChange={(e) => setCompletedQty(e.target.value)}
              />

              <label>الوزن المنجز</label>
              <input
                type="number"
                value={completedWeight}
                onChange={(e) => setCompletedWeight(e.target.value)}
              />
            </div>

            <button className="buttonglobal bluebutton">تحديث</button>
          </form>
        </div>
      </MainModal>
      {success && <SuccessEdite />}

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
    </div>
  );
};

export default OrderCustomer;
