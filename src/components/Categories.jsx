import fruit from "../assets/fruit.svg";
import vegetables from "../assets/vegetables.svg";
import fish from "../assets/fish.svg";
import bakery from "../assets/bakery.svg";
import meat from "../assets/meat.svg";
import pasta from "../assets/pasta.svg";
import sweets from "../assets/sweets.svg";

const Categories = () => {
  const items = [
    { icon: fruit, name: "Fruits" },
    { icon: vegetables, name: "Vegetables" },
    { icon: fish, name: "Semi-finished" },
    { icon: bakery, name: "Bakery" },
    { icon: meat, name: "Meat" },
    { icon: pasta, name: "Pasta" },
    { icon: sweets, name: "Sweets" },
  ];

  return (
    <div className="py-10">
      <div className="flex justify-between items-center bg-white shadow-lg rounded-xl px-10 py-6">

        {items.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center cursor-pointer hover:scale-110 transition">
            <img src={item.icon} alt={item.name} className="w-10 h-10" />
            <p className="mt-2 text-sm">{item.name}</p>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Categories;