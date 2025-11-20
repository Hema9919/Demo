import {  RightIcon } from "../icons/icons";
import MainModal from "../MainModelP";
import "./sub.css";
import { useState } from "react";

const Success = () => {
      const [open, setOpen] = useState(false);
    
  return (
    <div>
    <MainModal
        isOpen={open}
        onClose={() => setOpen(false)}
      >
        {/* فورم العميل */}
        <div>
            <RightIcon/>
            <h5>تم الاذافة بنجاح</h5>
        </div>
      </MainModal>
    </div>
  );
};

export default Success;

      // <LableData head="العميل" data="سامي محمد" />
      // <LableData head="رقم العملية" data="1254" />
