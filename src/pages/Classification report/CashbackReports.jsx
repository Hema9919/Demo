import "../css/Pages.css";
import Operations from "./../../components/Operations";
import {
  DebtIcon,
  ExelIcon,
  PDFIcon,

} from "./../../components/icons/icons";

const CashbackReports = () => {

  return (
    <div>
      <Operations
        title="تقرير الخزنة "
        icon={<DebtIcon />}
        actions={
          <>
            <input type="text" placeholder="بحث" className="inputc" />
       
            <button className="operabut pink">
              <PDFIcon />
            </button>
            <button className="operabut teal">
              <ExelIcon />
            </button>
          </>
        }
    
      />
   
    </div>
  );
};

export default CashbackReports;
