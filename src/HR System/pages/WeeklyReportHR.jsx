import SideBarHR from "../components/SideBarHR";
import NavNotification from "./../../components/NavNotification";
import Operations from "./../../components/Operations";
import {
  ClientsIcon,
  ClearIcon,
  EyeeIcon,
  EdittIcon,
  DeleteIcon,
  StoreIcon
} from "../../components/icons/icons";
import TableView from "./../../components/Subcomponents/TableView";
import { useState } from "react";
import Targetnumbers from './../../components/Targetnumbers';

const WeeklyReportHR
 = () => {
  /*الجدول*/
  const [page, setPage] = useState(1);
  const limit = 10;
  const [filteredItems, setFilteredItems] = useState([]);

  const columns = [
    { label: "#", key: "index" },
    { label: "الاسم", key: "name" },
    { label: "السبت", key: "stock" },
    { label: "الاحد", key: "unit_name" },
    { label: "الاثنين", key: "department_name" },
    { label: "الثلاثاء", key: "available_weight" },
    { label: "الاربعاء", key: "min_stock" },
    { label: "الخميس", key: "created_at" },
  ];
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
      <span>
        <DeleteIcon style={{ cursor: "pointer", color: "red" }} />
      </span>
    ),
  ];
  const targetData = [
  {
    icon: StoreIcon,
    title: "اجمالي المستحقات",
    number: 45582,
    change: 12.5,
    isIncrease: true,
  },
  {
    icon: StoreIcon,
    title: "اجمالي الخصومات",
    number: 12345,
    change: 5.2,
    isIncrease: false,
  },
  {
    icon: StoreIcon,
    title: "اجمالي الاضافات",
    number: 67890,
    change: 8.7,
    isIncrease: true,
  },
];
  return (
    <div className="homep">
      <SideBarHR />
      <NavNotification />
            <Targetnumbers targets={targetData} />

      <Operations
        title="تقارير اسبوعية او شهرية"
        icon={<ClientsIcon />}
        // tableData={filteredUsers}
        // columns={columns}
        actions={
          <>
          
          </>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">

              <div className="filter">
                <label>من تاريخ</label>
                <input type="date" />
              </div>
                            <div className="filter">
                <label>الى تاريخ</label>
                <input type="date" />
              </div>

            </div>

            <div className="SC">
              <button
                className="operabut"
                style={{ backgroundColor: "#62b7e5" }}
              >
                <ClearIcon />
              </button>
            </div>
          </div>
        }
      />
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

export default WeeklyReportHR
;
