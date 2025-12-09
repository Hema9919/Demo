import SideBarHR from "../components/SideBarHR";
import NavNotification from "./../../components/NavNotification";
import Operations from "./../../components/Operations";
import {
  RecordIcon,
  ClearIcon,
  EyeeIcon,
  EdittIcon,
  DeleteIcon,
  Add,
} from "../../components/icons/icons";
import TableView from "./../../components/Subcomponents/TableView";
import { useState } from "react";
import MainModal from "./../../components/MainModelP";
import Discount from "../components/Discount";
import Addition from './../components/Addition';

const DeductionsAdditionsHR = () => {
  const [open, setOpen] = useState(false);
  const [userType, setUserType] = useState("buy"); // 'sell' أو 'buy'

  /*الجدول*/
  const [page, setPage] = useState(1);
  const limit = 10;
  const [filteredItems, setFilteredItems] = useState([]);

  const columns = [
    { label: "#", key: "index" },
    { label: "العملية", key: "name" },
    { label: "الموظف", key: "stock" },
    { label: "اجمالي المبلغ", key: "unit_name" },
    { label: "عدد الاقساط الشهرية", key: "department_name" },
    { label: "قيمة القسط الشهري", key: "available_weight" },
    { label: "السبب", key: "min_stock" },
    { label: "التاريخ", key: "created_at" },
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
        title="قائمة الخصومات والاضافات"
        icon={<RecordIcon />}
        // tableData={filteredUsers}
        // columns={columns}
        actions={
          <>
            <button
              onClick={() => setOpen(true)}
              className="buttonglobal bluebutton"
            >
              إضافة جديد
            </button>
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
      <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="اضافة خصم او اضافة جديدة"
        icon={<Add />}
      >
        <div className="divider"></div>
        <div className="choose borderdiv">
          <p>نوع العملية</p>
          <div className="check">
            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="customer"
                checked={userType === "buy"}
                onChange={() => setUserType("buy")}
              />
              <span className="circle"></span>
              خصم
            </label>
            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="supplier"
                checked={userType === "sell"}
                onChange={() => setUserType("sell")}
              />
              <span className="circle"></span>
              اضافة
            </label>
          </div>
        </div>
        {userType === "buy" && <Discount />}
        {userType === "sell" && <Addition />}
      </MainModal>
    </div>
  );
};

export default DeductionsAdditionsHR;
