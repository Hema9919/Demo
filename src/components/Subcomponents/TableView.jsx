import "./sub.css";

const TableView = ({
  columns,
  data,
  actions,
  page,
  total,
  limit,
  onPageChange,
  tableId,
}) => {
  return (
    <div className="Gside">
      <div className="table-container">
        <table className="custom-table" id={tableId}>
          <thead>
            <tr>
              {columns.map((col, idx) => (
                <th key={idx}>{col.label}</th>
              ))}

              {actions && <th>خيارات</th>}
            </tr>
          </thead>
          {/* 
          <tbody>
            {data.length > 0 ? (
              data.map((row, idx) => (
                <tr key={idx}>
                  {columns.map((col, ci) => (
                    <td key={ci}>{row[col.key]}</td>
                  ))}

                  {actions && (
                    <td className="actions-cell">
                      {actions.map((ActionBtn, ai) => (
                        <span key={ai}>{ActionBtn(row)}</span>
                      ))}
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + 1} className="nodata">
                  لا توجد بيانات
                </td>
              </tr>
            )}
          </tbody> */}
          <tbody>
            {data.length > 0 ? (
              data.map((row, idx) => (
                <tr key={idx}>
                  {/* {columns.map((col, ci) => (
                    <td key={ci}>
                      {col.key === "index"
                        ? (page - 1) * limit + idx + 1
                        : row[col.key]}
                    </td>
                  ))} */}
                  {columns.map((col, ci) => (
                    <td key={ci}>
                      {col.key === "index"
                        ? (page - 1) * limit + idx + 1
                        : col.render
                        ? col.render(row[col.key], row)
                        : row[col.key]}
                    </td>
                  ))}

                  {actions && (
                    <td className="actions-cell">
                      {actions.map((ActionBtn, ai) => (
                        <span key={ai}>{ActionBtn(row)}</span>
                      ))}
                    </td>
                  )}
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

        {/* Pagination */}
        <div className="pagination">
          <span>{`${(page - 1) * limit + 1}-${page * limit} of ${total}`}</span>

          <div className="pages">
            <button
              disabled={page === 1}
              onClick={() => onPageChange(page - 1)}
            >
              &lt;
            </button>

            <span className="current">{page}</span>

            <button
              disabled={page * limit >= total}
              onClick={() => onPageChange(page + 1)}
            >
              &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableView;
