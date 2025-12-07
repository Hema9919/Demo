import "./css/Targetnumbers.css";
import { PercentageincreaseIcon, PercentagedecreaseIcon } from "./icons/icons";

const Targetnumbers = ({ targets }) => {
  return (
    <div className="Gside targetnumber">
      {targets.map((item, index) => {
        const Icon = item.icon;
        return (
          <div className="target" key={index}>
            <div className="title">
              <Icon />
              <p>{item.title}</p>
            </div>
            <div className="flexrow">
              <div className="increase">
                صرف
                <p>{item.numberout}</p>
                <PercentageincreaseIcon />
              </div>
              <div className="increase">
                استلام
                <p>{item.numberin}</p>
                <PercentagedecreaseIcon />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Targetnumbers;
