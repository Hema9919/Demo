// CardsView.js
import "./sub.css"; // CSS للكروت

const CardsView = ({ data, columns, actions }) => {
  return (
    <div className="cards-container Gside">
      {data.map((row, idx) => (
        <div className="card" key={idx}>
          {columns.map((col) => (
            <div className="card-row" key={col.key}>
              <span className="card-label">{col.label}:</span>
              <span className="card-value">
                {col.key === "index" ? idx + 1 : row[col.key]}
              </span>
            </div>
          ))}
          {actions && (
            <div className="card-actions">
              {actions.map((ActionBtn, ai) => (
                <span key={ai}>{ActionBtn(row)}</span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CardsView;
