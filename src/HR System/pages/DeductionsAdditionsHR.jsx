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
import Addition from "./../components/Addition";
import Advance from "./../components/Advance";
import MonyCard from "./../components/MonyCard";

const DeductionsAdditionsHR = () => {
  const [open, setOpen] = useState(false);
  const [userType, setUserType] = useState("discount");
  /*الجدول*/
  const [page, setPage] = useState(1);
  const limit = 10;
  const [filteredItems, setFilteredItems] = useState([]);

  /*جدول السلفة*/
  const columnsadv = [
    { label: "#", key: "index" },
    { label: "اسم العميل", key: "name" },
    { label: " اجمالي المبلغ", key: "total_amount" },
    { label: "الدفعة الشهرية", key: "monthly_amount" },
    { label: "عدد الشهور", key: "months" },
    { label: "المبلغ المدفوع", key: "paid_months" },
    { label: "المبلغ المتبقي", key: "remaining_amount" },
    { label: "الحالة", key: "status" },
    { label: "السبب", key: "reason" },
    { label: "تاريخ البداية", key: "start_month" },
    { label: "تاريخ النهاية", key: "end_month" },
    { label: "تاريخ الاضافة", key: "created_at" },
  ];
  const actionsadv = [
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
  /*جدول الخصم*/
  const columnsdis = [
    { label: "#", key: "index" },
    { label: "العملية", key: "name" },
    { label: "الموظف", key: "stock" },
    { label: "اجمالي المبلغ", key: "unit_name" },
    { label: "عدد الاقساط الشهرية", key: "department_name" },
    { label: "قيمة القسط الشهري", key: "available_weight" },
    { label: "السبب", key: "min_stock" },
    { label: "التاريخ", key: "created_at" },
  ];
  const actionsdis = [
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
  /*جدول المكافاة*/
  const columnsadd = [
    { label: "#", key: "index" },
    { label: "العملية", key: "name" },
    { label: "الموظف", key: "stock" },
    { label: "اجمالي المبلغ", key: "unit_name" },
    { label: "عدد الاقساط الشهرية", key: "department_name" },
    { label: "قيمة القسط الشهري", key: "available_weight" },
    { label: "السبب", key: "min_stock" },
    { label: "التاريخ", key: "created_at" },
  ];
  const actionsadd = [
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

  /*التحويل بين الكارد والجدول*/
  const [viewMode, setViewMode] = useState("table"); // <-- table أو card
  const [showTable, setShowTable] = useState(true);
  const [activeTable, setActiveTable] = useState("addition");

  const handleToggleView = () => {
    setViewMode(viewMode === "table" ? "card" : "table");
    setShowTable(!showTable);
  };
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
              onClick={() => {
                setActiveTable("addition");
              }}
              className="buttonglobal orange"
            >
              مكافأة
            </button>

            <button
              onClick={() => {
                setActiveTable("discount");
              }}
              className="buttonglobal redc"
            >
              خصم
            </button>

            <button
              onClick={() => {
                setActiveTable("advance");
              }}
              className="buttonglobal yellow"
            >
              سلفة
            </button>
            <button
              onClick={() => setOpen(true)}
              className="buttonglobal bluebutton"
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
      <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="اضافة خصم او مكافأة او سلفة جديدة"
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
                value="discounter"
                checked={userType === "discount"}
                onChange={() => setUserType("discount")}
              />
              <span className="circle"></span>
              خصم
            </label>

            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="bonuser"
                checked={userType === "bonus"}
                onChange={() => setUserType("bonus")}
              />
              <span className="circle"></span>
              مكافأة
            </label>

            <label className="custom-radio">
              <input
                type="radio"
                name="payment"
                value="advanceer"
                checked={userType === "advance"}
                onChange={() => setUserType("advance")}
              />
              <span className="circle"></span>
              سلفة
            </label>
          </div>
        </div>
        {userType === "discount" && <Discount />}
        {userType === "bonus" && <Addition />}
        {userType === "advance" && <Advance />}
      </MainModal>

      {/* ================== TABLE VIEW ================== */}
      {viewMode === "table" && activeTable === "addition" && (
        <TableView
          tableId="table-to-print"
          columns={columnsadd}
          data={filteredItems.slice((page - 1) * limit, page * limit)}
          page={page}
          total={filteredItems.length}
          limit={limit}
          onPageChange={setPage}
          actions={actionsadd}
        />
      )}

      {viewMode === "table" && activeTable === "advance" && (
        <TableView
          tableId="table-to-print"
          columns={columnsadv}
          data={filteredItems.slice((page - 1) * limit, page * limit)}
          page={page}
          total={filteredItems.length}
          limit={limit}
          onPageChange={setPage}
          actions={actionsadd}
        />
      )}

      {viewMode === "table" && activeTable === "discount" && (
        <TableView
          tableId="table-to-print"
          columns={columnsdis}
          data={filteredItems.slice((page - 1) * limit, page * limit)}
          page={page}
          total={filteredItems.length}
          limit={limit}
          onPageChange={setPage}
          actions={actionsdis}
        />
      )}

      {/* ================== CARD VIEW ================== */}
      {viewMode === "card" && (
        <div className="Gside gridrow">
          {filteredItems.map((item) => (
            <MonyCard key={item.id} data={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default DeductionsAdditionsHR;
