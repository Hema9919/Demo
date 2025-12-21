

// import "./css/Targetnumbers.css";

const Targetnumbers = ({ targets = [] }) => {
  return (
    <div className="Gside targetnumber">
      {targets.map((item, index) => {
        const Icon = item.icon;

        return (
          <div className="target" key={index}>
            <div className="title">
              {Icon && <Icon />}
              <p>{item.title}</p>
            </div>

            <div className="flexrow target2">
              {item.stats?.map((stat, i) => (
                <div className="increase" key={i}>
                  {stat.label}
                  <p>{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Targetnumbers;


