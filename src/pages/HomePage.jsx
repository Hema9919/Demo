import "./css/Pages.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Targetnumbers from "./../components/Targetnumbers";
import {
  UserblueIcon,
  PurchasenumberIcon,
  TargetIcon,
  Paint,
  OperationsIcon,
} from "../components/icons/icons";
import CustomerOrdersChart from "../components/CustomerOrdersChart ";
import CustomerOrdersChart2 from "../components/CustomerOrdersChart2";
import Layout from "../components/Layout";

const HomePage = () => {

// أضف هذا الـ state مع باقي states
const [monthlyData, setMonthlyData] = useState([]);

// دالة لحساب الفلاتر الافتراضية (آخر سنة)
const getDefaultFilters = () => {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = String(now.getMonth() + 1).padStart(2, '0');
  
  // نرجع آخر سنة كاملة
  const from = `${currentYear - 1}-01`; // بداية السنة الماضية
  const to = `${currentYear}-${currentMonth}`; // حتى الشهر الحالي من السنة الحالية
  
  return { from, to };
};

// في useEffect الأول:
useEffect(() => {
  const defaultFilters = getDefaultFilters();
  setFilters(defaultFilters);
  fetchData(defaultFilters);
  fetchMonthlyData(defaultFilters); // جلب البيانات الشهرية
}, []);

// دالة جديدة لجلب البيانات الشهرية للرسم البياني
const fetchMonthlyData = async (filterParams = {}) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(
      "https://backendthree.mansourpack.com/api/mainPage/ReportWithDetails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(filterParams),
      }
    );

    if (!response.ok) {
      throw new Error("فشل في جلب البيانات الشهرية");
    }

    const result = await response.json();
    if (result.status) {
      setMonthlyData(result.months || []);
    }
  } catch (err) {
    console.error("Error fetching monthly data:", err);
  }
};

// في handleFilterApply:
const handleFilterApply = () => {
  setLoading(true);
  const filterParams = {};
  
  if (filters.from) filterParams.from = filters.from;
  if (filters.to) filterParams.to = filters.to;
  
  fetchData(filterParams);
  fetchMonthlyData(filterParams); // جلب البيانات الشهرية مع الفلتر
};

// في handleFilterClear:
const handleFilterClear = () => {
  const defaultFilters = getDefaultFilters();
  setFilters(defaultFilters);
  setLoading(true);
  fetchData({});
  fetchMonthlyData({});
  setShowFilter(false);
};












  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    from: null,
    to: null,
  });
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async (filterParams = {}) => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/mainPage/Report",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(filterParams),
        }
      );

      if (!response.ok) {
        throw new Error("فشل في جلب البيانات");
      }

      const result = await response.json();
      if (result.status) {
        setData(result);
        // تحديث الفلاتر المعروضة مع البيانات الجديدة
        setFilters({
          from: result.filters.from,
          to: result.filters.to,
        });
      } else {
        throw new Error("البيانات غير متوفرة");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // const handleFilterApply = () => {
  //   setLoading(true);
  //   const filterParams = {};

  //   if (filters.from) filterParams.from = filters.from;
  //   if (filters.to) filterParams.to = filters.to;

  //   fetchData(filterParams);
  //   // setShowFilter(false);
  // };

  // const handleFilterClear = () => {
  //   setFilters({
  //     from: null,
  //     to: null,
  //   });
  //   setLoading(true);
  //   fetchData({});
  //   setShowFilter(false);
  // };

  if (loading) return <div>جاري التحميل...</div>;
  if (error) return <div>خطأ: {error}</div>;
  if (!data) return <div>لا توجد بيانات</div>;

  // حساب عدد العمليات
  const totalOperations = data.sales.totals.count + data.purchases.totals.count;

  // إعداد بيانات target
  const targetData = [
    {
      icon: UserblueIcon,
      title: "عدد العمليات",
      stats: [{ label: "الاجمالي", value: totalOperations }],
    },
    {
      icon: PurchasenumberIcon,
      title: "اجمالي المصروفات والايرادات",
      stats: [
        {
          label: "المصروفات",
          value: data.cash_flow.totals.expenses.total,
        },
        {
          label: "الإيرادات",
          value: data.cash_flow.totals.revenues.total,
        },
      ],
    },
    {
      icon: TargetIcon,
      title: "اجمالي المبيعات والمشتريات",
      stats: [
        {
          label: "المبيعات",
          value: data.sales.totals.total_price,
        },
        {
          label: "المشتريات",
          value: data.purchases.totals.total_price,
        },
      ],
    },
  ];

  // بيانات Chart 1: جميع طلبات العملاء
  const chartData1 = [
    {
      name: "تم التنفيذ",
      value: data.orders.totals.completed,
    },
    {
      name: "جاري التنفيذ",
      value: data.orders.totals.in_progress,
    },
  ];

  // بيانات Chart 2: الأصناف
  const chartData2 = [
    {
      name: "جيد",
      value: data.items.totals.good,
    },
    {
      name: "مطلوب",
      value: data.items.totals.required,
    },
  ];

  // بيانات Chart 3: العمليات
  const chartData3 = [
    {
      name: "بيع",
      value: data.sales.totals.count,
    },
    {
      name: "شراء",
      value: data.purchases.totals.count,
    },
  ];

  // الحصول على آخر 3 طلبات
  const lastThreeOrders = data.orders.details.slice(0, 3);

  // الحصول على آخر 3 أصناف مطلوبة
  const lastThreeRequiredItems = data.items.details
    .filter((item) => item.status === "مطلوب")
    .slice(0, 3);

  return (
    <Layout>
      <div className="homep">
        {/* فلترة التاريخ */}
        <div className="filter-section Gside">
          <div
            className="filter-header"
            onClick={() => setShowFilter(!showFilter)}
          >
            {/* <FilterIcon /> */}
            {/* <span>فلترة حسب التاريخ</span> */}
            {filters.from || filters.to ? (
              <span className="filter-badge">
                {filters.from || "البداية"} → {filters.to || "النهاية"}
              </span>
            ) : null}
          </div>

          <div className="filter-form flexrowfilter">
            <div className="filter-inputs flexrowfilter">
              <div className="input-group1">
                <label htmlFor="from">من:</label>
                <input
                  type="month"
                  id="from"
                  value={filters.from || ""}
                  onChange={(e) =>
                    setFilters({ ...filters, from: e.target.value })
                  }
                  placeholder="YYYY-MM"
                />
              </div>

              <div className="input-group1">
                <label htmlFor="to">إلى:</label>
                <input
                  type="month"
                  id="to"
                  value={filters.to || ""}
                  onChange={(e) =>
                    setFilters({ ...filters, to: e.target.value })
                  }
                  placeholder="YYYY-MM"
                />
              </div>
            </div>

            <div className="filter-actions">
              <button
                className="buttonglobal bluebutton"
                onClick={handleFilterApply}
              >
                تطبيق
              </button>
              <button
                className="buttonglobal graybutton"
                onClick={handleFilterClear}
              >
                مسح الفلتر
              </button>
            </div>
          </div>
        </div>

        <Targetnumbers targets={targetData} />

        <div className="all Gside">
          <CustomerOrdersChart
            totalOrders={data.orders.totals.count}
            data={chartData1}
            title="جميع الطلبات"
            head="طلبات العملاء"
            icon={<Paint />}
          />

          <CustomerOrdersChart
            totalOrders={data.items.totals.total}
            data={chartData2}
            title="جميع الاصناف"
            head="الاصناف"
            icon={<Paint />}
          />

          <CustomerOrdersChart
            totalOrders={totalOperations}
            data={chartData3}
            title="جميع العمليات"
            head="العمليات"
            icon={<Paint />}
          />
        </div>

        {/* <CustomerOrdersChart2
        salesTotal={data.sales.totals.total_price}
        purchasesTotal={data.purchases.totals.total_price}
      /> */}

        {/* ... الكود الحالي ... */}
<CustomerOrdersChart2
  salesTotal={Number(data.sales.totals.total_price) || 0}
  purchasesTotal={Number(data.purchases.totals.total_price) || 0}
  months={monthlyData}
/>

        <div className="all Gside">
          {/* بطاقة آخر الطلبات */}
          <div className="card">
            <div className="headcard">
              <OperationsIcon />
              <h5>اخر الطلبات</h5>
            </div>
            <div className="divider"></div>

            {lastThreeOrders.length > 0 ? (
              lastThreeOrders.map((order) => {
                // تحليل الـ note لاستخراج البيانات إذا لزم الأمر
                let noteData = {};
                try {
                  noteData = JSON.parse(order.note || "{}");
                } catch (e) {
                  noteData = {};
                }

                return (
                  <div key={order.id} className="order-item full flexcol">
                    <div className="title htitle">
                      <h3>{order.name}</h3>
                      <span
                        className={`status ${
                          order.done_percentage === "100.00"
                            ? "completed"
                            : "in-progress"
                        }`}
                      >
                        {order.done_percentage === "100.00"
                          ? "تم التنفيذ"
                          : "قيد التنفيذ"}
                      </span>
                    </div>
                    <div className="title flexcol">
                      <span>
                        الكمية: {order.available_weight} {order.unit}
                      </span>
                      <span>نسبة الإنجاز: {order.done_percentage}%</span>
                      {noteData.client && <p>العميل: {noteData.client.name}</p>}
                    </div>
                    <div className="divider"></div>
                  </div>
                );
              })
            ) : (
              <div className="no-items">
                <p>لا توجد طلبات حالياً</p>
              </div>
            )}

            <button
              className="buttonglobal bluebutton"
              onClick={() => navigate("/orders")}
            >
              عرض الكل
            </button>
          </div>

          {/* بطاقة الأصناف الناقصة */}
          <div className="card">
            <div className="headcard">
              <OperationsIcon />
              <h5>الاصناف الناقصه</h5>
            </div>
            <div className="divider"></div>

            {lastThreeRequiredItems.length > 0 ? (
              lastThreeRequiredItems.map((item) => (
                <div key={item.id} className="item">
                  <div className="order-item full flexcol">
                    <p>{item.name}</p>
                    <p className="status required">مطلوب</p>
                  </div>
                  <div className="title flexcol">
                    <span>
                      المخزون الحالي: {item.stock} {item.unit}
                    </span>
                    <span>
                      الحد الأدنى: {item.min_stock} {item.unit}
                    </span>
                    <p>الوزن المتاح: {item.available_weight}</p>
                  </div>
                  <div className="divider"></div>
                </div>
              ))
            ) : (
              <div className="no-items">
                <p>لا توجد أصناف ناقصة حالياً</p>
              </div>
            )}

            <button
              className="buttonglobal bluebutton"
              onClick={() => navigate("/store")}
            >
              عرض الكل
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;
