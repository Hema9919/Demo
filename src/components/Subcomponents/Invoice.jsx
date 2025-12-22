// import "./sub.css";
// import Logo from "../../assets/images/Logo.png";
// import TableViewInvoice from "./TableViewInvoice";

// const Invoice = ({ printDate, columns, data, transactionData }) => {
//   // تأكد من أن transactionData ليس null
//   if (!transactionData) {
//     return <div>لا توجد بيانات للفاتورة</div>;
//   }

//   // استخراج بيانات العميل من transactionData
//   const clientData = transactionData.originalData?.client || {};
//   const transactionInfo = transactionData.originalData || {};

//   return (
//     <div id="Invoice">
//       <div className="headinvoice">
//         <img src={Logo} alt="Logo" />
//         <h6>رقم الفاتورة: {transactionInfo.id || "غير محدد"}</h6>
//       </div>
//       <br></br>
//       <div className="htitle">تفاصيل الفاتورة</div>
//       <div className="flexrowinvoice">
//         <div className="lables">
//           <div className="flexrow full">
//             <span>اسم العميل:</span>
//             <span>{clientData.name || "غير محدد"}</span>
//           </div>
//           <br></br>
//           <div className="flexrow full">
//             <span>رقم المعاملة:</span>
//             <span>{transactionInfo.id || "غير محدد"}</span>
//           </div>
//         </div>
//         <div className="lables">
//           <div className="flexrow full">
//             <span>التاريخ:</span>
//             <span>{transactionInfo.date || "غير محدد"}</span>
//           </div>
//           <br></br>

//           <div className="flexrow full">
//             <span>المورد:</span>
//             <span>شركة منصور</span>
//           </div>
//         </div>
//         <div className="lables">
//           <div className="flexrow full">
//             <span>تاريخ الطباعة:</span>
//             <span>{printDate}</span>
//           </div>
//           <br></br>

//           <div className="flexrow full">
//             <span>نوع العميل:</span>
//             <span>
//               {clientData.type === "client"
//                 ? "عميل"
//                 : clientData.type === "supplier"
//                 ? "مورد"
//                 : "غير محدد"}
//             </span>
//           </div>
//         </div>
//       </div>
//       <br></br>

//       <br></br>

//       <TableViewInvoice
//         tableId="table-to-print"
//         columns={columns}
//         data={data}
//       />
//       <br></br>
//       {/* معلومات مالية إضافية */}
//       <div className="flexrowinvoice">
//         <div className="flexrow full">
//           <span>المبلغ الإجمالي:</span>
//           <span>{transactionInfo.total_after_discount || "0.00"}</span>
//         </div>
//         <div className="flexrow full">
//           <span>المدفوع:</span>
//           <span>{transactionInfo.paid || "0.00"}</span>
//         </div>
//         <div className="flexrow full">
//           <span>المتبقي:</span>
//           <span>{transactionInfo.remaining || "0.00"}</span>
//         </div>
//       </div>
//       <div className="print-actionsinv save">
//         <button
//           onClick={() => window.print()}
//           className="print-btninv  bluebutton buttonglobal"
//         >
//     طباعة الفاتورة
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Invoice;
import "./sub.css";
import Logo from "../../assets/images/Logo.png";
import TableViewInvoice from "./TableViewInvoice";

const Invoice = ({ printDate, columns, data, transactionData }) => {
  // تأكد من أن transactionData ليس null
  if (!transactionData) {
    return <div>لا توجد بيانات للفاتورة</div>;
  }

  // استخراج بيانات العميل من transactionData
  const clientData = transactionData.originalData?.client || {};
  const transactionInfo = transactionData.originalData || {};

  // دالة للطباعة
  const handlePrint = () => {
    // حفظ حالة التمرير الحالية
    const scrollY = window.scrollY;

    // تحضير الفاتورة للطباعة
    const printContent = document.getElementById("Invoice");
    const originalBody = document.body.innerHTML;

    // نسخ محتوى الفاتورة
    const printHtml = `
      <html>
        <head>
          <title>فاتورة ${transactionInfo.id || ""}</title>
          <style>
            @page {
              margin: 15mm;
              size: A4;
            }
            
            body {
              font-family: 'Arial', 'Segoe UI', sans-serif;
              direction: rtl;
              margin: 0;
              padding: 20px;
              background: white;
            }
            
            .invoice-container {
              width: 100%;
              max-width: 210mm;
              margin: 0 auto;
            }
            
            .header {
              display: flex;
              justify-content: space-between;
              align-items: center;
              border-bottom: 2px solid #000;
              padding-bottom: 15px;
              margin-bottom: 20px;
            }
            
            .header img {
              height: 60px;
            }
            
            .invoice-title {
              background: #f5f5f5;
              text-align: center;
              padding: 10px;
              font-size: 18px;
              font-weight: bold;
              border: 1px solid #000;
              margin-bottom: 20px;
            }
            
            .invoice-details {
              display: flex;
              justify-content: space-between;
              margin-bottom: 20px;
            }
            
            .detail-section {
              flex: 1;
              margin: 0 10px;
            }
            
            .detail-row {
              display: flex;
              justify-content: space-between;
              margin-bottom: 8px;
              padding-bottom: 4px;
              border-bottom: 1px dashed #ddd;
            }
            
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
            }
            
            th, td {
              border: 1px solid #000;
              padding: 8px;
              text-align: center;
            }
            
            th {
              background-color: #f2f2f2;
              font-weight: bold;
            }
            
            .summary {
              background: #f9f9f9;
              padding: 15px;
              border: 1px solid #000;
              margin: 20px 0;
            }
            
            .summary-row {
              display: flex;
              justify-content: space-between;
              margin-bottom: 8px;
            }
            
            .print-btn {
              display: none;
            }
            
            /* إخفاء العناصر غير المرغوب فيها في الطباعة */
            .no-print {
              display: none;
            }
          </style>
        </head>
        <body>
          <div class="invoice-container">
            <div class="header">
              <img src="${Logo}" alt="Logo" />
              <div>
                <h2>فاتورة مبيعات</h2>
                <p><strong>رقم الفاتورة:</strong> ${
                  transactionInfo.id || "غير محدد"
                }</p>
              </div>
            </div>
            
            <div class="invoice-title">تفاصيل الفاتورة</div>
            
            <div class="invoice-details">
              <div class="detail-section">
                <div class="detail-row">
                  <span>اسم العميل:</span>
                  <span><strong>${clientData.name || "غير محدد"}</strong></span>
                </div>
                <div class="detail-row">
                  <span>رقم المعاملة:</span>
                  <span>${transactionInfo.id || "غير محدد"}</span>
                </div>
                <div class="detail-row">
                  <span>رقم الهاتف:</span>
                  <span>${clientData.phone || "غير محدد"}</span>
                </div>
              </div>
              
              <div class="detail-section">
                <div class="detail-row">
                  <span>التاريخ:</span>
                  <span>${transactionInfo.date || "غير محدد"}</span>
                </div>
                <div class="detail-row">
                  <span>المورد:</span>
                  <span>شركة منصور</span>
                </div>
                <div class="detail-row">
                  <span>العنوان:</span>
                  <span>${clientData.address || "غير محدد"}</span>
                </div>
              </div>
              
              <div class="detail-section">
                <div class="detail-row">
                  <span>تاريخ الطباعة:</span>
                  <span>${printDate}</span>
                </div>
                <div class="detail-row">
                  <span>نوع العميل:</span>
                  <span>${
                    clientData.type === "client"
                      ? "عميل"
                      : clientData.type === "supplier"
                      ? "مورد"
                      : "غير محدد"
                  }</span>
                </div>
          
              </div>
            </div>
            
            <div class="summary">
              <h3>الملخص المالي</h3>
              <div class="summary-row">
                <span>المبلغ الإجمالي:</span>
                <span><strong>${
                  transactionInfo.total_after_discount || "0.00"
                }</strong></span>
              </div>
              <div class="summary-row">
                <span>الخصم:</span>
                <span>${transactionInfo.total_discount || "0.00"}</span>
              </div>
              <div class="summary-row">
                <span>المدفوع:</span>
                <span>${transactionInfo.paid || "0.00"}</span>
              </div>
              <div class="summary-row">
                <span>المتبقي:</span>
                <span><strong>${
                  transactionInfo.remaining || "0.00"
                }</strong></span>
              </div>
            </div>
            
            <h3>تفاصيل العناصر</h3>
            <table>
              <thead>
                <tr>
                  ${columns.map((col) => `<th>${col.label}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${data
                  .map(
                    (item, index) => `
                  <tr>
                    <td>${index + 1}</td>
                    ${columns
                      .slice(1)
                      .map((col) => {
                        let value = item[col.key];
                        if (col.render && typeof col.render === "function") {
                          value = col.render(value);
                        }
                        return `<td>${value || ""}</td>`;
                      })
                      .join("")}
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
            
        <div class="signatures">
              <div style="text-align: center; margin-top: 50px;">
                <div style="border-top: 1px solid #000; width: 200px; margin: 0 auto; padding-top: 10px;">
                  توقيع البائع
                </div>
              </div>
              <div style="text-align: center; margin-top: 50px;">
                <div style="border-top: 1px solid #000; width: 200px; margin: 0 auto; padding-top: 10px;">
                  توقيع العميل
                </div>
              </div>
            </div>    
            
            <div style="text-align: center; margin-top: 30px; font-style: italic; font-size: 12px;">
              شكراً لتعاملكم مع شركة منصور
            </div>
          </div>
          
          <script>
            // طباعة الصفحة تلقائياً
            window.onload = function() {
              setTimeout(function() {
                window.print();
              }, 500);
              
              // إغلاق النافذة بعد الطباعة
              window.onafterprint = function() {
                window.close();
              };
            }
          </script>
        </body>
      </html>
    `;

    // فتح نافذة جديدة للطباعة
    const printWindow = window.open("", "_blank");
    printWindow.document.write(printHtml);
    printWindow.document.close();
  };

  return (
    <div id="Invoice">
      <div className="headinvoice">
        <img src={Logo} alt="Logo" />
        <h6>رقم الفاتورة: {transactionInfo.id || "غير محدد"}</h6>
      </div>
      <br></br>
      <div className="htitle">تفاصيل الفاتورة</div>
      <div className="flexrowinvoice">
        <div className="lables">
          <div className="flexrow full">
            <span>اسم العميل:</span>
            <span>{clientData.name || "غير محدد"}</span>
          </div>
          <br></br>
          <div className="flexrow full">
            <span>رقم المعاملة:</span>
            <span>{transactionInfo.id || "غير محدد"}</span>
          </div>
        </div>
        <div className="lables">
          <div className="flexrow full">
            <span>التاريخ:</span>
            <span>{transactionInfo.date || "غير محدد"}</span>
          </div>
          <br></br>

          <div className="flexrow full">
            <span>المورد:</span>
            <span>شركة منصور</span>
          </div>
        </div>
        <div className="lables">
          <div className="flexrow full">
            <span>تاريخ الطباعة:</span>
            <span>{printDate}</span>
          </div>
          <br></br>

          <div className="flexrow full">
            <span>نوع العميل:</span>
            <span>
              {clientData.type === "client"
                ? "عميل"
                : clientData.type === "supplier"
                ? "مورد"
                : "غير محدد"}
            </span>
          </div>
        </div>
      </div>
      <br></br>



      <TableViewInvoice
        tableId="table-to-print"
        columns={columns}
        data={data}
      />
      <br></br>
      {/* معلومات مالية إضافية */}
      <div className="flexrowinvoice">
        <div className="flexrow full">
          <span>المبلغ الإجمالي:</span>
          <span>{transactionInfo.total_after_discount || "0.00"}</span>{" "}
        </div>
        <div className="flexrow full">
          <span>المدفوع:</span>
          <span>{transactionInfo.paid || "0.00"}</span>
        </div>
        <div className="flexrow full">
          <span>المتبقي:</span>
          <span>{transactionInfo.remaining || "0.00"}</span>
        </div>
      </div>
      <br></br>
      {/* زر الطباعة - سيظهر فقط في الشاشة وليس في الطباعة */}
      <div className="print-actionsinv save">
        <button
          onClick={handlePrint}
          className="print-btninv bluebutton buttonglobal"
        >
          طباعة الفاتورة
        </button>
      </div>
    </div>
  );
};

export default Invoice;
