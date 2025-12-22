// import "./css/Pages.css";
// import { useState } from "react";
// import SideBar from "../components/SideBar";
// import NavNotification from "../components/NavNotification";
// import Layout from "../components/Layout";

// import Operations from "../components/Operations";
// import {
//   EyeIcon,
// formatDateTim,
//   SearchIcon,
//   ClearIcon,
//   Add,
//   AccountstatementIcon,
// } from "../components/icons/icons";
// /*MainModel*/
// import MainModal from "../components/MainModelP";
// const NoteficationPage = () => {
//   const [open, setOpen] = useState(false);
//   const companyDebtsColumns = [
//     { label: "#", key: "index" },
//     { label: "القيمة", key: "amount" },
//     { 
//       label: "نوع الشيك", 
//       key: "check_type",
//       render: (value) => value === "incoming" ? "وارد" : "صادر"
//     },
//     {
//       label: "تاريخ الاستحقاق",
//       key: "due_date",
//       render: (value) => formatDateTim(value),
//     },
//     { 
//       label: "الأيام المتبقية", 
//       key: "remaining_days",
//       render: (value) => `${value} يوم`
//     },
//     { 
//       label: "الحالة", 
//       key: "status",
//       render: (value) => value === "due" ? "تم التنبيه" : "لما يتم التنبيه"
//     },
//     { 
//       label: "اسم العميل", 
//       key: "client.name" 
//     },
//   ];

//   // إعداد الإجراءات
//   const rulesActions = [
//     (row) => (
//       <span
//         onClick={() => {
//           handleEdit(row);
//         }}
//         style={{ cursor: "pointer", color: "#4CAF50", marginLeft: "10px" }}
//       >
//         <EyeIcon />
//       </span>
//     ),
  
//   ];
//   return (
//     <div>
//       <Layout />
//       <Operations
//         title="قائمة الااشعارات"
//         icon={<AccountstatementIcon />}
//         actions={
//           <>
//             <input type="text" placeholder="بحث" className="inputc" />
//             <button
//               className="buttonglobal bluebutton"
//               onClick={() => setOpen(true)}
//             >
//               إضافة جديد
//             </button>
         
//           </>
//         }
//         filters={
//           <div className="bodyoperation">
//             <div className="filters">
//               <div className="filter">
//                 {" "}
//                 <label htmlFor="">عنوان الاشعار</label>
//                 <input type="text" placeholder="ابحث" />
//               </div>
//               <div className="filter">
//                 <label htmlFor="">تاريخ الاشعار</label>
//                 <input type="text" placeholder="ابحث" />
//               </div>
//             </div>
//             <div className="SC">
//               <button
//                 style={{ backgroundColor: "#04307e" }}
//                 className="operabut"
//               >
//                 <SearchIcon />
//               </button>
//               <button
//                 style={{ backgroundColor: "#62b7e5" }}
//                 className="operabut"
//               >
//                 <ClearIcon />
//               </button>
//             </div>
//           </div>
//         }
//       />

//       <MainModal
//         isOpen={open}
//         onClose={() => setOpen(false)}
//         title="إضافة اشعار جديد"
//         icon={<Add />}
//       >
//         <div>
//           <form action="" className="formcustmor formuser">
//             <label htmlFor="">عنوان الاشعار</label>
//             <input type="text" />
//             <label htmlFor="">المستخدم</label>
//             <input type="text" />
//             <label htmlFor="">وصف الاشعار</label>
//             <input type="text" />
//           </form>
//           <button className="buttonglobal bluebutton">اضافة</button>
//         </div>
//       </MainModal>


//       <TableView
//         tableId="table-to-print"
//         columns={companyDebtsColumns}
//         data={alertsData.slice((page - 1) * limit, page * limit)}
//         page={page}
//         total={alertsData.length}
//         limit={limit}
//         onPageChange={(p) => setPage(p)}
//         actions={rulesActions}
//       />
//     </div>
//   );
// };

// export default NoteficationPage;

import "./css/Pages.css";
import { useState, useEffect } from "react";
import SideBar from "../components/SideBar";
import NavNotification from "../components/NavNotification";
import Layout from "../components/Layout";
import Operations from "../components/Operations";
import {
  EyeIcon,
  formatDateTim,
  SearchIcon,
  ClearIcon,
  Add,
  AccountstatementIcon,
} from "../components/icons/icons";
/*MainModel*/
import MainModal from "../components/MainModelP";
import TableView from "./../components/Subcomponents/TableView";

const NoteficationPage = () => {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 10;
  
  // البيانات
  const [notifications, setNotifications] = useState([]);
  const [notificationDetails, setNotificationDetails] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  
  // حالة الفلاتر
  const [filters, setFilters] = useState({
    title: "",
    created_at: "",
  });
  
  // حالة البيانات المصفاة
  const [filteredNotifications, setFilteredNotifications] = useState([]);

  const token = localStorage.getItem("token");

  // جلب الإشعارات
  const fetchNotifications = async () => {
    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/notification/indexNotification",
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
          const notificationsData = result.data || [];
          setNotifications(notificationsData);
          setFilteredNotifications(notificationsData);
        }
      }
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  // طلب API كل 24 ساعة
  useEffect(() => {
    const sendDailyNotification = async () => {
      try {
        const response = await fetch(
          "https://backendthree.mansourpack.com/api/notification/storeNotification",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({}),
          }
        );

        if (response.ok) {
          console.log("Daily notification request sent successfully");
        }
      } catch (error) {
        console.error("Error sending daily notification:", error);
      }
    };

    // إرسال الطلب أول مرة عند تحميل الصفحة
    sendDailyNotification();

    // إعداد interval لإرسال الطلب كل 24 ساعة
    const intervalId = setInterval(() => {
      sendDailyNotification();
    }, 24 * 60 * 60 * 1000); // 24 ساعة

    // تنظيف interval عند إلغاء التحميل
    return () => clearInterval(intervalId);
  }, [token]);

  // جلب بيانات عند تحميل الصفحة
  useEffect(() => {
    fetchNotifications();
  }, []);

  // تطبيق الفلاتر على البيانات
  useEffect(() => {
    let filtered = [...notifications];
    
    // فلترة حسب العنوان
    if (filters.title) {
      filtered = filtered.filter(item => 
        item.title?.toLowerCase().includes(filters.title.toLowerCase())
      );
    }
    
    // فلترة حسب تاريخ الإنشاء
    if (filters.created_at) {
      filtered = filtered.filter(item => {
        const itemDate = new Date(item.created_at).toISOString().split('T')[0];
        return itemDate === filters.created_at;
      });
    }
    
    setFilteredNotifications(filtered);
    setPage(1); // العودة للصفحة الأولى بعد التصفية
  }, [filters, notifications]);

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
      title: "",
      created_at: "",
    });
  };

  // عرض تفاصيل الإشعار
  const handleShowDetails = async (notification) => {
    try {
      const response = await fetch(
        `https://backendthree.mansourpack.com/api/notification/showNotification/${notification.id}`,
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
          setNotificationDetails(result.data);
          setShowDetailsModal(true);
        }
      }
    } catch (error) {
      console.error("Error fetching notification details:", error);
    }
  };

  // إعداد أعمدة الجدول
  const notificationColumns = [
    { label: "#", key: "index" },
    { 
      label: "عنوان الإشعار", 
      key: "title" 
    },
    { 
      label: "وصف الإشعار", 
      key: "body" 
    },
    { 
      label: "نوع الإشعار", 
      key: "type",
      render: (value) => {
        const types = {
          "check": "تنبيه شيك",
          // يمكن إضافة أنواع أخرى هنا
        };
        return types[value] || value;
      }
    },
    { 
      label: "تاريخ الإنشاء", 
      key: "created_at",
      render: (value) => formatDateTim(value)
    },
    { 
      label: "حالة القراءة", 
      key: "is_read",
      render: (value) => value === 1 ? "تمت القراءة" : "غير مقروء"
    },
  ];

  // إعداد الإجراءات
  const notificationActions = [
    (row) => (
      <span
        onClick={() => handleShowDetails(row)}
        style={{ cursor: "pointer", color: "#4CAF50", marginLeft: "10px" }}
      >
        <EyeIcon />
      </span>
    ),
  ];

  // تحضير البيانات مع index
  const notificationsData = filteredNotifications.map((item, index) => ({
    index: index + 1,
    ...item,
  }));

  return (
    <div>
      <Layout />
      <Operations
        title="قائمة الاشعارات"
        icon={<AccountstatementIcon />}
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
                <label htmlFor="title">عنوان الاشعار</label>
                <input 
                  type="text" 
                  placeholder="ابحث" 
                  value={filters.title}
                  onChange={(e) => handleFilterChange("title", e.target.value)}
                />
              </div>
              <div className="filter">
                <label htmlFor="created_at">تاريخ الاشعار</label>
                <input 
                  type="date" 
                  value={filters.created_at}
                  onChange={(e) => handleFilterChange("created_at", e.target.value)}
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

      {/* فورم إضافة إشعار جديد */}
      <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="إضافة اشعار جديد"
        icon={<Add />}
      >
        <div>
          <form action="" className="formcustmor formuser">
            <label htmlFor="">عنوان الاشعار</label>
            <input type="text" />
            <label htmlFor="">المستخدم</label>
            <input type="text" />
            <label htmlFor="">وصف الاشعار</label>
            <input type="text" />
          </form>
          <button className="buttonglobal bluebutton">اضافة</button>
        </div>
      </MainModal>

      {/* عرض تفاصيل الإشعار */}
      <MainModal
        isOpen={showDetailsModal}
        onClose={() => {
          setShowDetailsModal(false);
          setNotificationDetails(null);
        }}
        title="تفاصيل الإشعار"
        icon={<EyeIcon />}
      >
        {notificationDetails && (
          <div className="notification-details">
            <div className="detail-item">
              <strong>عنوان الإشعار:</strong>
              <span>{notificationDetails.title}</span>
            </div>
            <div className="detail-item">
              <strong>وصف الإشعار:</strong>
              <span>{notificationDetails.body}</span>
            </div>
            <div className="detail-item">
              <strong>نوع الإشعار:</strong>
              <span>{notificationDetails.type}</span>
            </div>
            <div className="detail-item">
              <strong>تاريخ الإنشاء:</strong>
              <span>{formatDateTim(notificationDetails.created_at)}</span>
            </div>
            <div className="detail-item">
              <strong>حالة القراءة:</strong>
              <span>{notificationDetails.is_read === 1 ? "تمت القراءة" : "غير مقروء"}</span>
            </div>
            
            {notificationDetails.check_alert && (
              <>
                <h4>تفاصيل تنبيه الشيك</h4>
                <div className="detail-item">
                  <strong>القيمة:</strong>
                  <span>{notificationDetails.check_alert.amount}</span>
                </div>
                <div className="detail-item">
                  <strong>نوع الشيك:</strong>
                  <span>{notificationDetails.check_alert.check_type === "incoming" ? "وارد" : "صادر"}</span>
                </div>
                <div className="detail-item">
                  <strong>تاريخ الاستحقاق:</strong>
                  <span>{formatDateTim(notificationDetails.check_alert.due_date)}</span>
                </div>
                <div className="detail-item">
                  <strong>الأيام المتبقية:</strong>
                  <span>{notificationDetails.check_alert.remaining_days} يوم</span>
                </div>
                <div className="detail-item">
                  <strong>الحالة:</strong>
                  <span>{notificationDetails.check_alert.status === "due" ? "تم التنبيه" : "لما يتم التنبيه"}</span>
                </div>
                {notificationDetails.check_alert.client && (
                  <div className="detail-item">
                    <strong>اسم العميل:</strong>
                    <span>{notificationDetails.check_alert.client.name}</span>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </MainModal>

      <TableView
        tableId="table-to-print"
        columns={notificationColumns}
        data={notificationsData.slice((page - 1) * limit, page * limit)}
        page={page}
        total={notificationsData.length}
        limit={limit}
        onPageChange={(p) => setPage(p)}
        // actions={notificationActions}
      />
    </div>
  );
};

export default NoteficationPage;