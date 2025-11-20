import "./css/Pages.css";
import SideBar from "./../components/SideBar";
import NavNotification from "./../components/NavNotification";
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
const targetData = [
  {
    icon: UserblueIcon,
    title: "عدد العمليات",
    number: 45582,
    change: 12.5,
    isIncrease: true,
  },
  {
    icon: PurchasenumberIcon,
    title: "اجمالي المصروفات",
    number: 12345,
    change: 5.2,
    isIncrease: false,
  },
  {
    icon: TargetIcon,
    title: "اجمالي الايرادات",
    number: 67890,
    change: 8.7,
    isIncrease: true,
  },
];

//chart
const chartData1 = [
  { name: "تم التنفيذ", value: 7 },
  { name: "جاري التنفيذ", value: 43 },
];
const chartData2 = [
  { name: "جيد", value: 7 },
  { name: "مطلوب", value: 43 },
];
const chartData3 = [
  { name: "بيع", value: 7 },
  { name: "شراء", value: 43 },
];

const HomePage = () => {
  return (
    <div className="homep">
      <SideBar />
      <NavNotification />
      <Targetnumbers targets={targetData} />
      <div className="all">
        <CustomerOrdersChart
          totalOrders={50}
          data={chartData1}
          title="جميع الطلبات"
          head="طلبات العملاء"
          icon=<Paint />
        />
        <CustomerOrdersChart
          totalOrders={50}
          data={chartData2}
          title="جميع الاصتاف"
          head="الاصناف"
          icon=<Paint />
        />
        <CustomerOrdersChart
          totalOrders={50}
          data={chartData3}
          title="جميع العمليات"
          head="العمليات"
          icon=<Paint />
        />
      </div>
      <CustomerOrdersChart2 />

      <div className=" card3">
        <div className="card">
          <div className="headcard">
            <OperationsIcon/>
            <h5>اخر الاشعارات</h5>
          </div>
          <div className="divider"></div>
          <div className="title">
            <p>عنوان الاشعار</p>
            <p>منذ 3 ساعات</p>
          </div>
          <div>
            <p>تهلتاتبياف</p>
          </div>
          <button className="buttonglobal bluebutton">عرض الكل</button>
        </div>

   <div className="card">
          <div className="headcard">
            <OperationsIcon/>
            <h5>اخر الطلبات</h5>
          </div>
          <div className="divider"></div>
          <div className="title">
            <p>الصنف</p>
            <p> قيد التنفيذ</p>
          </div>
          <div>
            <p>تهلتاتبياف</p>
          </div>
          <button className="buttonglobal bluebutton">عرض الكل</button>
        </div>

          <div className="card">
          <div className="headcard">
            <OperationsIcon/>
            <h5>الاصناف الناقصه</h5>
          </div>
          <div className="divider"></div>
          <div className="title">
            <p>الصنف</p>
            <p> مطلوب</p>
          </div>
          <div>
            <p>تهلتاتبياف</p>
          </div>
          <button className="buttonglobal bluebutton">عرض الكل</button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
