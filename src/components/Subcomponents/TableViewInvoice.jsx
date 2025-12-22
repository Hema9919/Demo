import "./sub.css";

const TableViewInvoice = ({ columns, data, tableId }) => {
  return (
    <div className="table-container">
      <table className="custom-table" id={tableId}>
        <thead>
          <tr>
            {columns.map((col, idx) => (
              <th key={idx}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((row, idx) => (
              <tr key={idx}>
                {columns.map((col, ci) => (
                  <td key={ci}>
                    {col.key === "index"
                      ? idx + 1
                      : col.render
                      ? col.render(row[col.key], row)
                      : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length + 1} className="nodata">
                لا توجد بيانات
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TableViewInvoice;
