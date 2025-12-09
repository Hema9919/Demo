import SideBarHR from "../components/SideBarHR";
import NavNotification from "./../../components/NavNotification";
import Operations from "./../../components/Operations";
import {
  RecordIcon,
  ClearIcon,
  EyeeIcon,
  EdittIcon,
  DeleteIcon,
} from "../../components/icons/icons";
import TableView from "./../../components/Subcomponents/TableView";
import { useState } from "react";

const DepartureHR = () => {
  /*الجدول*/
  const [page, setPage] = useState(1);
  const limit = 10;
  const [filteredItems, setFilteredItems] = useState([]);

  const columns = [
    { label: "#", key: "index" },
    { label: "اليوم", key: "name" },
    { label: "التاريخ", key: "stock" },
    { label: "وقت الحضور", key: "unit_name" },
    { label: "وقت الانصراف", key: "department_name" },
    { label: "اجمالي ساعات العممل", key: "available_weight" },
    { label: "الساعات الاضافية", key: "min_stock" },
    { label: "اجمالي المستحق", key: "created_at" },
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
            <button className="buttonglobal bluebutton">إضافة جديد</button>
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

export default DepartureHR;
