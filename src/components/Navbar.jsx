import { useContext, useState } from "react";
import { MdFastfood } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";
import { FiShoppingBag } from "react-icons/fi";
import { dataContext } from "../context/UserContext";
import { useSelector } from "react-redux";



export function Navbar({ food_items }) {
  let items = useSelector((item) => item.cart)
  
  
  // Navbar.jsx
    let { searchTerm, setSearchTerm, setFilteredItems,showCart,setShowcart } =
      useContext(dataContext);

    function handleChange(e) {
      const user = e.target.value;
      setSearchTerm(user);

      const filtered = food_items.filter((item) =>
        item.food_name.toLowerCase().includes(user.toLowerCase())
      );
      setFilteredItems(filtered); // filter result context me bhej diya
    }
  function handleClick() {
    if (showCart === false) {
      setShowcart(true);
    }
    else {
      setShowcart(false);
      console.log(showCart);
    }

    }
    

  return (
    <div className="w-[full] h-[100px] flex justify-evenly items-center px-[5px] md:px-[8px]">
      <div className="w-[50px] h-[50px] bg-[white] flex flex-col justify-center items-center rounded-[10px] shadow-xl">
        <MdFastfood className="w-[30px] h-[30px] text-[green]" />
      </div>
      <form className="w-[45%] md:w-[70%] h-[60px] bg-[white] flex items-center px-[20px] gap-[20px] rounded-[10px] shadow-medium">
        <IoMdSearch
          className="h-[20px] w-[20px] text-[green] "
          onSubmit={(e) => e.preventDefault()}
        />
        <input
          type="text"
          placeholder="Search items ..."
          className="bg-[white] w-[100%] outline-none text-[13px] md:text-[20px]"
          onChange={handleChange}
          
        />
      </form>
      <div className="w-[54px] h-[53px] bg-[white] flex  flex-col justify-center items-center rounded-[10px] shadow-xl relative" onClick={handleClick}>
        <span className="absolute top-[0px] right-[1px] text-green-500 font-semibold text-[15px]">
          {items.length}
        </span>
        <FiShoppingBag className="w-[30px] h-[30px] text-[green]" />
      </div>
    </div>
  );
}
