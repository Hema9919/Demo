// import "./css/Operations.css";
// const Operations = ({ title, icon, actions, filters, children }) => {
//   return (
//     <div className="Gside operations">
//       {/* Header */}
//       <div className="headoperation">
//         <div className="title">
//           {icon}
//           <h5>{title}</h5>
//         </div>

//         <div className="butopera">

//           {/* هنا بيظهر أي أزرار جاية من برّه */}
//           {actions}
//         </div>
//       </div>

//       <div className="divider"></div>

//       {/* Filters Section */}
//       <div className="bodyoperation">
//         {/* لو فيه فلاتر من برّه نعرضها */}
//         {filters}

//         {/* children لو محتاج تعرض أي حاجة تحت الفلاتر */}
//         {children}
//       </div>
//     </div>
//   );
// };

// export default Operations;

import "./css/Operations.css";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";
// import amiri from "../assets/fonts/Amiri-Regular.ttf"; // المسار حسب مشروعك

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { ExelIcon, PDFIcon } from "../components/icons/icons";
const Operations = ({ title, icon, filters, tableData, columns,actions }) => {
  // تصدير PDF
const printTable = () => {
  const table = document.getElementById("table-to-print");

  // clone الجدول
  const cloneTable = table.cloneNode(true);

  // إزالة آخر عمود (الإجراءات)
  cloneTable.querySelectorAll("tr").forEach((tr) => {
    tr.removeChild(tr.lastElementChild);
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
          <button className="operabut pink" onClick={printTable}>
            <PDFIcon />
          </button>
          <button className="operabut teal" onClick={exportExcel}>
            <ExelIcon />
          </button>
                    {actions}

        </div>
      </div>

      <div className="divider"></div>

      <div className="bodyoperation">{filters}</div>
    </div>
  );
};

export default Operations;
      //   <div className="butopera">

      //     {/* هنا بيظهر أي أزرار جاية من برّه */}
      //     {actions}
      //   </div>
      // </div>

      // <div className="divider"></div>

      // {/* Filters Section */}
      // <div className="bodyoperation">
      //   {/* لو فيه فلاتر من برّه نعرضها */}
      //   {filters}

      //   {/* children لو محتاج تعرض أي حاجة تحت الفلاتر */}
      //   {children}
      // </div>
