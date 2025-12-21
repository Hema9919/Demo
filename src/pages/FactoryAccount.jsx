

import "./css/Pages.css";
import { Add, formatDateTim, DeleteIcon, FactoryaccountIcon } from "./../components/icons/icons";
import Operations from "./../components/Operations";
import MainModal from "./../components/MainModelP";
import { useState, useEffect } from "react";
import Success from "./../components/Subcomponents/Success";
import TableView from "./../components/Subcomponents/TableView";
import Delete from "./../components/Subcomponents/Delete";
import Layout from "../components/Layout";

const FactoryAccount = () => {
  const [openDelete, setOpenDelete] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // حالات الفورمات المطلوبة
  const [openRulesModal, setOpenRulesModal] = useState(false); // إضافة قواعد
  const [openPaymentModal, setOpenPaymentModal] = useState(false); // سداد مديونية تصنيع
  const [openPurchasePaymentModal, setOpenPurchasePaymentModal] = useState(false); // سداد مديونية مشتريات

  // حالات الجداول (تظهر/تختفي في الصفحة الرئيسية)
  const [showRulesTable, setShowRulesTable] = useState(false);
  const [showFactoryDebtTable, setShowFactoryDebtTable] = useState(false);
  const [showPurchaseDebtTable, setShowPurchaseDebtTable] = useState(false);

  // البيانات
  const [rules, setRules] = useState([]);
  const [factoryAccounts, setFactoryAccounts] = useState(null);
  const [companyDebts, setCompanyDebts] = useState([]);
  
  // حالة التحميل
  const [loading, setLoading] = useState(false);
  
  // فورم إضافة قاعدة
  const [ruleForm, setRuleForm] = useState({
    trigger: "purchase",
    field: "price",
    operation: "add",
    value_type: "fixed",
    value: "",
    description: ""
  });

  // فورم سداد مديونية تصنيع
  const [paymentForm, setPaymentForm] = useState({
    amount: "",
    payment_method: "cash",
    note: ""
  });

  // فورم سداد مديونية مشتريات
  const [purchasePaymentForm, setPurchasePaymentForm] = useState({
    amount: "",
    payment_method: "cash",
    note: ""
  });

  // العنصر المحدد للحذف أو السداد
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedDebtItem, setSelectedDebtItem] = useState(null);
  const [selectedCompanyDebt, setSelectedCompanyDebt] = useState(null);

  const token = localStorage.getItem("token");

  // جلب القواعد
  const fetchRules = async () => {
    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/factory/rules/index",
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
          setRules(result.data || []);
        }
      }
    } catch (error) {
      console.error("Error fetching rules:", error);
    }
  };

  // جلب مديونية التصنيع
  const fetchFactoryAccounts = async () => {
    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/factory/acount/index",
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
          setFactoryAccounts(result.data || null);
        }
      }
    } catch (error) {
      console.error("Error fetching factory accounts:", error);
    }
  };

  // جلب مديونية المشتريات
  const fetchCompanyDebts = async () => {
    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/factory/paymentCompany/getCompanyDebts",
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
          setCompanyDebts(result.data || []);
        }
      }
    } catch (error) {
      console.error("Error fetching company debts:", error);
    }
  };

  // إضافة قاعدة جديدة
  const handleAddRule = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/factory/rules/store",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(ruleForm),
        }
      );

      if (response.ok) {
        const result = await response.json();
        if (result.status) {
          setSuccess(true);
          setOpenRulesModal(false);
          setRuleForm({
            trigger: "purchase",
            field: "price",
            operation: "add",
            value_type: "fixed",
            value: "",
            description: ""
          });
          fetchRules();
        }
      }
    } catch (error) {
      console.error("Error adding rule:", error);
    } finally {
      setLoading(false);
    }
  };

  // سداد مديونية تصنيع
  const handleFactoryPayment = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/factory/payment/store",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            factory_account_id: selectedDebtItem?.id,
            amount: paymentForm.amount,
            payment_method: paymentForm.payment_method,
            note: paymentForm.note
          }),
        }
      );

      if (response.ok) {
        const result = await response.json();
        if (result.status) {
          setSuccess(true);
          setOpenPaymentModal(false);
          setPaymentForm({
            amount: "",
            payment_method: "cash",
            note: ""
          });
          fetchFactoryAccounts();
        }
      }
    } catch (error) {
      console.error("Error making factory payment:", error);
    } finally {
      setLoading(false);
    }
  };

  // سداد مديونية مشتريات
  const handlePurchasePayment = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "https://backendthree.mansourpack.com/api/factory/paymentCompany/storeDebtompany",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            factory_account_id: selectedCompanyDebt?.id,
            amount: purchasePaymentForm.amount,
            payment_method: purchasePaymentForm.payment_method,
            note: purchasePaymentForm.note
          }),
        }
      );

      if (response.ok) {
        const result = await response.json();
        if (result.status) {
          setSuccess(true);
          setOpenPurchasePaymentModal(false);
          setPurchasePaymentForm({
            amount: "",
            payment_method: "cash",
            note: ""
          });
          fetchCompanyDebts();
        }
      }
    } catch (error) {
      console.error("Error making company payment:", error);
    } finally {
      setLoading(false);
    }
  };

  // حذف عنصر
  const handleDelete = async () => {
    if (!selectedItem) return;
    setLoading(true);

    let url = "";
    const { type, id } = selectedItem;

    switch (type) {
      case "rule":
        url = `https://backendthree.mansourpack.com/api/factory/rules/destroy/${id}`;
        break;
      default:
        return;
    }

    try {
      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const result = await response.json();
        if (result.status) {
          setSuccess(true);
          setOpenDelete(false);
          
          // تحديث البيانات بعد الحذف
          switch (type) {
            case "rule":
              fetchRules();
              break;
          }
        }
      }
    } catch (error) {
      console.error("Error deleting item:", error);
    } finally {
      setLoading(false);
      setSelectedItem(null);
    }
  };

  // إعداد الأعمدة
  const rulesColumns = [
    { label: "#", key: "index" },
    { label: "الحدث", key: "trigger" },
    { label: "الحقل", key: "field" },
    // { label: "العملية", key: "operation" },
    // { label: "نوع القيمة", key: "value_type" },
    { label: "القيمة", key: "value" },
    { label: "الوصف", key: "description" },
    { label: "تاريخ الإنشاء", key: "created_at",
    render: (value) => formatDateTim(value), },
  ];

  const factoryAccountColumns = [
    { label: "#", key: "index" },
    { label: "نوع العملية", key: "type" },
    { label: "رقم المرجع", key: "reference_id" },
    { label: "المبلغ", key: "amount" },
    { label: "الرصيد", key: "balance" },
    { label: "ملاحظات", key: "note" },
    { label: "تاريخ العملية", key: "created_at",
    render: (value) => formatDateTim(value), },
  ];

  const companyDebtsColumns = [
    { label: "#", key: "index" },
    { label: "اسم الشركة", key: "company_name" },
    { label: "المديونية", key: "debt" },
    { label: "تاريخ آخر عملية", key: "created_at",
    render: (value) => formatDateTim(value), },
  ];

  // إعداد الإجراءات
  const rulesActions = [
    (row) => (
      <span
        onClick={() => {
          setSelectedItem({ type: "rule", id: row.id });
          setOpenDelete(true);
        }}
        style={{ cursor: "pointer", color: "red" }}
      >
        <DeleteIcon />
      </span>
    ),
  ];

  const factoryAccountActions = [
    (row) => (
      <button
        className="small-button green"
        onClick={() => {
          setSelectedDebtItem(row);
          setOpenPaymentModal(true);
        }}
      >
        سدد
      </button>
    ),
  ];

  const companyDebtsActions = [
    (row) => (
      <button
        className="small-button green"
        onClick={() => {
          setSelectedCompanyDebt(row);
          setOpenPurchasePaymentModal(true);
        }}
      >
        سدد
      </button>
    ),
  ];

  // تحضير البيانات مع index
  const rulesData = rules.map((item, index) => ({
    index: index + 1,
    ...item,
    trigger: item.trigger === "purchase" ? "مشتريات" : "مبيعات",
    field: item.field === "price" ? "سعر" : item.field === "weight" ? "وزن" : "الكميه",
  }));

  const factoryAccountData = factoryAccounts?.last_operation ? [{
    index: 1,
    ...factoryAccounts.last_operation
  }] : [];

  const companyDebtsData = companyDebts.map((item, index) => ({
    index: index + 1,
    ...item
  }));

  // وظيفة لإخفاء جميع الجداول
  const hideAllTables = () => {
    setShowRulesTable(false);
    setShowFactoryDebtTable(false);
    setShowPurchaseDebtTable(false);
  };

  // وظيفة لتبديل عرض جدول القواعد
  const toggleRulesTable = () => {
    hideAllTables();
    setShowRulesTable(!showRulesTable);
    if (!showRulesTable) {
      fetchRules();
    }
  };

  // وظيفة لتبديل عرض جدول مديونية التصنيع
  const toggleFactoryDebtTable = () => {
    hideAllTables();
    setShowFactoryDebtTable(!showFactoryDebtTable);
    if (!showFactoryDebtTable) {
      fetchFactoryAccounts();
    }
  };

  // وظيفة لتبديل عرض جدول مديونية المشتريات
  const togglePurchaseDebtTable = () => {
    hideAllTables();
    setShowPurchaseDebtTable(!showPurchaseDebtTable);
    if (!showPurchaseDebtTable) {
      fetchCompanyDebts();
    }
  };

  return (
    <div className="homep">
      <Layout />
      <Operations
        title="حساب المصنع"
        icon={<FactoryaccountIcon />}
        actions={
          <>
            <div className="towbuuton">
              <button
                className="buttonglobal bluebutton"
                onClick={() => setOpenRulesModal(true)}
              >
                إضافة قواعد
              </button>
              <button
                className={`buttonglobal ${showRulesTable ? 'active' : 'redc'}`}
                onClick={toggleRulesTable}
              >
                {showRulesTable ? 'إخفاء القواعد' : 'قواعد المصنع'}
              </button>
            </div>
            <div className="towbuuton">
              <button
                className={`buttonglobal ${showFactoryDebtTable ? 'active' : 'orange'}`}
                onClick={toggleFactoryDebtTable}
              >
                {showFactoryDebtTable ? 'إخفاء مديونية التصنيع' : 'مديونية تصنيع'}
              </button>
              <button
                className={`buttonglobal ${showPurchaseDebtTable ? 'active' : 'yellow'}`}
                onClick={togglePurchaseDebtTable}
              >
                {showPurchaseDebtTable ? 'إخفاء مديونية المشتريات' : 'مديونية مشتريات'}
              </button>
            </div>
          </>
        }
        filters={<></>}
      />

      {/* فورم اضافة قواعد (Popup) */}
      <MainModal
        isOpen={openRulesModal}
        onClose={() => setOpenRulesModal(false)}
        title="إضافة قاعدة"
        icon={<Add />}
      >
        <div>
          <form className="formcustmor" onSubmit={handleAddRule}>
            <div className="borderdiv full">
              <h6 className="titleform">معلومات القاعدة</h6>

              <label>الحدث</label>
              <select
                value={ruleForm.trigger}
                onChange={(e) =>
                  setRuleForm({ ...ruleForm, trigger: e.target.value })
                }
                required
              >
                <option value="purchase">مشتريات</option>
                <option value="sale">مبيعات</option>
              </select>

              <label>الحقل</label>
              <select
                value={ruleForm.field}
                onChange={(e) =>
                  setRuleForm({ ...ruleForm, field: e.target.value })
                }
                required
              >
                <option value="price">سعر</option>
                <option value="weight">وزن</option>
                <option value="quantity">الكميه</option>
              </select>

              {/* <label>العملية</label>
              <input
                type="text"
                value={ruleForm.operation}
                readOnly
                className="disabled-input"
              />

              <label>نوع القيمة</label>
              <input
                type="text"
                value={ruleForm.value_type}
                readOnly
                className="disabled-input"
              /> */}

              <label>القيمة</label>
              <input
                type="number"
                step="0.01"
                value={ruleForm.value}
                onChange={(e) =>
                  setRuleForm({ ...ruleForm, value: e.target.value })
                }
                required
              />

              <label>الوصف</label>
              <input
                value={ruleForm.description}
                onChange={(e) =>
                  setRuleForm({ ...ruleForm, description: e.target.value })
                }
                required
                rows="3"
              />
            </div>
            <button
              className="buttonglobal bluebutton"
              type="submit"
              disabled={loading}
            >
              {loading ? "جاري الإضافة..." : "إضافة"}
            </button>
          </form>
        </div>
      </MainModal>

      {/* فورم سداد مديونية تصنيع (Popup) */}
      <MainModal
        isOpen={openPaymentModal}
        onClose={() => setOpenPaymentModal(false)}
        title="سداد مديونية التصنيع"
        icon={<Add />}
      >
        <div>
          <form className="formcustmor" onSubmit={handleFactoryPayment}>
            <div className="borderdiv full">
              <h6 className="titleform">معلومات السداد</h6>

              <label>المبلغ</label>
              <input
                type="number"
                step="0.01"
                value={paymentForm.amount}
                onChange={(e) =>
                  setPaymentForm({ ...paymentForm, amount: e.target.value })
                }
                required
              />

              <label>طريقة السداد</label>
              <select
                value={paymentForm.payment_method}
                onChange={(e) =>
                  setPaymentForm({ ...paymentForm, payment_method: e.target.value })
                }
                required
              >
                <option value="cash">كاش</option>
                <option value="deposit">ايداع</option>
                <option value="cash_box">صندوق نقدي</option>
              </select>

              <label>ملاحظات</label>
              <textarea
                value={paymentForm.note}
                onChange={(e) =>
                  setPaymentForm({ ...paymentForm, note: e.target.value })
                }
                rows="3"
              />
            </div>
            <button
              className="buttonglobal bluebutton"
              type="submit"
              disabled={loading}
            >
              {loading ? "جاري السداد..." : "سداد"}
            </button>
          </form>
        </div>
      </MainModal>

      {/* فورم سداد مديونية مشتريات (Popup) */}
      <MainModal
        isOpen={openPurchasePaymentModal}
        onClose={() => setOpenPurchasePaymentModal(false)}
        title="سداد مديونية المشتريات"
        icon={<Add />}
      >
        <div>
          <form className="formcustmor" onSubmit={handlePurchasePayment}>
            <div className="borderdiv full">
              <h6 className="titleform">معلومات السداد</h6>

              <label>المبلغ</label>
              <input
                type="number"
                step="0.01"
                value={purchasePaymentForm.amount}
                onChange={(e) =>
                  setPurchasePaymentForm({ ...purchasePaymentForm, amount: e.target.value })
                }
                required
              />

              <label>طريقة السداد</label>
              <select
                value={purchasePaymentForm.payment_method}
                onChange={(e) =>
                  setPurchasePaymentForm({ ...purchasePaymentForm, payment_method: e.target.value })
                }
                required
              >
                <option value="cash">كاش</option>
                <option value="deposit">ايداع</option>
                <option value="cash_box">صندوق نقدي</option>
              </select>

              <label>ملاحظات</label>
              <textarea
                value={purchasePaymentForm.note}
                onChange={(e) =>
                  setPurchasePaymentForm({ ...purchasePaymentForm, note: e.target.value })
                }
                rows="3"
              />
            </div>
            <button
              className="buttonglobal bluebutton"
              type="submit"
              disabled={loading}
            >
              {loading ? "جاري السداد..." : "سداد"}
            </button>
          </form>
        </div>
      </MainModal>

      {/* جدول قواعد المصنع (في الصفحة الرئيسية) */}
      {showRulesTable && (
        <div className="table-section">
          <div className="Gside">
            <h3>قواعد المصنع</h3>
          </div>
          <TableView
            tableId="rules-table"
            columns={rulesColumns}
            data={rulesData}
            page={1}
            total={rulesData.length}
            limit={10}
            onPageChange={() => {}}
            actions={rulesActions}
          />
        </div>
      )}

      {/* جدول مديونية التصنيع (في الصفحة الرئيسية) */}
      {showFactoryDebtTable && (
        <div className="table-section">
          <div className="Gside">
            <h3>مديونية التصنيع</h3>
          </div>
                 <TableView
                    tableId="factory-account-table"
                    columns={factoryAccountColumns}
                    data={factoryAccountData}
                    page={1}
                    total={1}
                    limit={10}
                    onPageChange={() => {}}
                    actions={factoryAccountActions}
                  />
     
        </div>
      )}

      {/* جدول مديونية المشتريات (في الصفحة الرئيسية) */}
      {showPurchaseDebtTable && (
        <div className="table-section">
          <div className="Gside">
            <h3>مديونية المشتريات</h3>
          </div>
          <TableView
            tableId="company-debts-table"
            columns={companyDebtsColumns}
            data={companyDebtsData}
            page={1}
            total={companyDebtsData.length}
            limit={10}
            onPageChange={() => {}}
            actions={companyDebtsActions}
          />
        </div>
      )}

      {success && <Success onClose={() => setSuccess(false)} />}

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

export default FactoryAccount;