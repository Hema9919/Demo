import { DeletIcon } from "../icons/icons";
import MainModal from "../MainModelP";
import "./sub.css";
import { useState } from "react";

const Delete = () => {
      const [open, setOpen] = useState(false);
    
  return (
    <div>
    <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
      >
        {/* فورم العميل */}
        <div>
            <DeletIcon/>
            <h5>هل انت متأكد من حذف هذا العنصر؟</h5>
            <button className="bluebutton .buttonglobal"></button>
        </div>
      </MainModal>
    </div>
  );
};

export default Delete;

      // <LableData head="العميل" data="سامي محمد" />
      // <LableData head="رقم العملية" data="1254" />
