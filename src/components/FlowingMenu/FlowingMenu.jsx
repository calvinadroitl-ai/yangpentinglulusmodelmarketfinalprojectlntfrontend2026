import "./FlowingMenu.css";

function FlowingMenu() {

  const items = [
    "Runway",
    "Editorial",
    "Luxury",
    "Streetwear",
    "Beauty"
  ];

  return (

    <div className="flowing-menu">

      {items.map((item) => (

        <div
          className="flowing-item"
          key={item}
        >

          {item}

        </div>

      ))}

    </div>

  );

}

export default FlowingMenu;