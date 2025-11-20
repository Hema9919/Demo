import "../css/Pages.css";
import Operations from "./../../components/Operations";
import {
  DebtIcon,
  ExelIcon,
  PDFIcon,

} from "./../../components/icons/icons";

const ItemsCarton = () => {

  return (
    <div>
      <Operations
        title="الاصناف بالكرتونة "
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

export default ItemsCarton;
