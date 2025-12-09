import SideBarHR from "../components/SideBarHR";
import NavNotification from "./../../components/NavNotification";
import Operations from "./../../components/Operations";
import {
  ClearIcon,
  EyeeIcon,
  EdittIcon,
  DeleteIcon,
  RecordIcon
} from "../../components/icons/icons";
import TableView from "./../../components/Subcomponents/TableView";
import { useState } from "react";

const AttendanceHR  = () => {
  /*الجدول*/
  const [page, setPage] = useState(1);
  const limit = 10;
  const [filteredItems, setFilteredItems] = useState([]);

  const columns = [
    { label: "#", key: "index" },
    { label: "الاسم", key: "name" },
    { label: "الرقم القومي", key: "stock" },
    { label: "رقم الهاتف", key: "unit_name" },
    { label: "نوعه", key: "department_name" },
    { label: "المسمى الوظيفي", key: "available_weight" },
    { label: "القسم", key: "min_stock" },
    { label: "عدد الايام الشهرية", key: "created_at" },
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
  return (
    <div className="homep">
      <SideBarHR />
      <NavNotification />
      <Operations
        title="سجل الحضور والانصراف"
        icon={<RecordIcon />}
        // tableData={filteredUsers}
        // columns={columns}
        actions={
          <>
            <button className="buttonglobal smawybutton">
              الزيادة السنوية
            </button>
            <button className="buttonglobal bluebutton">إضافة جديد</button>
          </>
        }
        filters={
          <div className="bodyoperation">
            <div className="filters">
              <div className="filter">
                <label>النوع</label>
                <select>
                  <option value="">ذكر</option>
                  <option value="">انثى</option>
                </select>
              </div>
              <div className="filter">
                <label>القسم</label>
                <select>
                  <option value="">ذكر</option>
                  <option value="">انثى</option>
                </select>
              </div>

              <div className="filter">
                <label>المسمى الوظيفي</label>
                <input type="text" />
              </div>

              <div className="filter">
                <label>تاريخ التوظيف</label>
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

export default AttendanceHR ;
