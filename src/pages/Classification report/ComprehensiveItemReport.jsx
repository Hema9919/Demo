import "../css/Pages.css";

import { useState } from "react";
import Operations from "../../components/Operations";
import {
  DebtIcon,
  ExelIcon,
  PDFIcon,
  FilterIcon,
} from "../../components/icons/icons";

const ComprehensiveItemReport = () => {

  return (
    <div className="flexcol full">
      <Operations
        title="تقرير الصنف الشامل"
        icon={<DebtIcon />}
        actions={
          <>
            <input type="text" placeholder="بحث" className="inputc"/>
            <button className="operabut lightgreen">
              <FilterIcon />
            </button>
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

export default ComprehensiveItemReport;
