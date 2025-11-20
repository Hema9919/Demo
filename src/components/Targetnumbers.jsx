import "./css/Targetnumbers.css";
import {
  PercentageincreaseIcon,
  PercentagedecreaseIcon,
} from "./icons/icons";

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
            <p className="num">{item.number}</p>
            <div className="increase">
              {item.isIncrease ? <PercentageincreaseIcon /> : <PercentagedecreaseIcon />}
              <p>{item.change} {item.isIncrease ? "زيادة" : "نقص"}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Targetnumbers;
