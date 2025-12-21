

import "./css/Operations.css";
import { useLocation } from "react-router-dom";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { ExelIcon, PDFIcon } from "../components/icons/icons";

const Operations = ({
  title,
  icon,
  filters,
  tableData = [], // حماية من undefined
  columns = [], // حماية من undefined
  actions,
}) => {
  const location = useLocation();

  // الصفحات اللي عايز تخفي فيها البوتونز
  const hideOnPages = ["/settings", "/statement", "/settings","/factory-account","/notefication"];
  const hideButtons = hideOnPages.includes(location.pathname);

  const hideOnPages1 = [
    "/employeeshr",
    "/deductionsadditionshr",
    "/salarypaymentshr",
    "/weeklyreporthr",
    "/attendancedeparturhr",
    "/statement",
    "/settings",
    "/factory-account",
    "/checks",
    "/notefication"
  ];
  const hideButtons1 = hideOnPages1.includes(location.pathname);

  // تصدير PDF
  const printTable = () => {
    const table = document.getElementById("table-to-print");
    if (!table) {
      console.warn("لا يوجد جدول للطباعة!");
      return;
    }

    // clone الجدول
    const cloneTable = table.cloneNode(true);

    // إزالة آخر عمود (الإجراءات) إذا موجود
    cloneTable.querySelectorAll("tr").forEach((tr) => {
      if (tr.children.length > 0) tr.removeChild(tr.lastElementChild);
    });

    const newWin = window.open("", "_blank");
    newWin.document.write(`
      <html>
        <head>
          <title>${title}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; direction: rtl; }
            h2 { text-align: center; margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; text-align: center; }
            th, td { border: 1px solid #333; padding: 10px; }
            th { background-color: #f2f2f2; }
          </style>
        </head>
        <body>
          <h2>${title}</h2>
          ${cloneTable.outerHTML}
        </body>
      </html>
    `);

    newWin.document.close();
    newWin.focus();
    newWin.print();
  };

  // تصدير Excel
  const exportExcel = () => {
    if (
      !tableData ||
      tableData.length === 0 ||
      !columns ||
      columns.length === 0
    ) {
      console.warn("لا توجد بيانات لتصدير Excel!");
      return;
    }

    const ws = XLSX.utils.json_to_sheet(tableData, {
      header: columns.map((c) => c.key),
    });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(data, `${title}.xlsx`);
  };

  return (
    <div className="Gside operations">
      <div className="headoperation">
        <div className="title">
          {icon}
          <h5>{title}</h5>
        </div>

        <div className="butopera">
          {actions}
          {!hideButtons1 && (
            <button className="operabut teal" onClick={exportExcel}>
              <ExelIcon />
            </button>
          )}
          {!hideButtons && (
            <>
              <button className="operabut pink" onClick={printTable}>
                <PDFIcon />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="divider"></div>

      <div className="bodyoperation">{filters}</div>
    </div>
  );
};

export default Operations;
