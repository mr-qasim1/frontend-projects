import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Catogries } from "../components/Catogries";
import { Card } from "../components/Card";
import { food_items } from "../components/Card";
import { RxCross2 } from "react-icons/rx";
import { useContext } from "react";
import { dataContext } from "../context/UserContext";
import { Card2 } from "../components/Card2";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";


export function Home() {
  const { showCart, setShowcart }=useContext(dataContext)
  const [cat, setCat] = useState(food_items);

  
  function filterFood(Catogries) {
    if (Catogries == "ALL") {
      setCat(food_items);
      console.log(cat);
    } else {
      let newList = food_items.filter(
        (value) => value.food_category === Catogries
      );
      setCat(newList);
      console.log(cat);
    }
  }
  function handleClick() {
    if (showCart === true) {
      setShowcart(false);
      
    }
    else {
      setShowcart(true);
      console.log(showCart);
    }
  }
  let items = useSelector((item) => item.cart)
  let subTotal = items.reduce((acc, currVal) => 
    acc+currVal.price*currVal.quantity,0
  ) 
  let taxes = 1.995;
  let deleiveryFee = 399;
  let total=Math.floor(subTotal+taxes+deleiveryFee)
  let {information,setInformation}=useContext(dataContext)
  


  
  return (
    <>
      <div className="bg-slate-200 w-full min-h-[200vh]">
        <Navbar food_items={food_items} />
        <Catogries Customonclick={filterFood} />
        <Card items={cat} />
      </div>
      <div
        className={`w-[100%] h-[100%] fixed top-0 right-0 bg-[white] shadow-xl ${
          showCart ? "translate-x-0" : "translate-x-full"
        } transition-all duration-600 md:w-[70vh]`}
      >
        <header className="flex items-center justify-between p-[10px] ">
          <span className="text-green-600 text-[18px] font-semibold">
            Order items
          </span>
          <RxCross2
            className="text-green-600 text-[18px] w-[30px] h-[20px] font-semibold cursor-pointer hover:text-grey-600"
            onClick={handleClick}
          />
        </header>
        {items.map((value, index) => (
          <Card2
            key={index}
            id={value.id}
            name={value.name}
            price={value.price}
            image={value.image}
            qty={value.quantity}
          />
        ))}

        {information && items.length>0 ? (
          <>
            <div className="p-[10px] flex flex-col w-[85%] m-[auto] border-t-[1px] border-t-black-1000  mt-[30px] border-b-[1px] border-b-black-1000 ">
              <div className="flex justify-between">
                <div>Subtotal</div>
                <p className="text-green-500">{subTotal}</p>
              </div>
              <div className="flex justify-between">
                <div>Delivery Fee</div>
                <p className="text-green-500">{deleiveryFee}</p>
              </div>
              <div className="flex justify-between">
                <div>Taxes</div>
                <p className="text-green-500">{taxes}</p>
              </div>
            </div>
            <div className="flex flex-col w-[85%] m-[auto] ">
              <div className="flex justify-between pt-[10px]">
                <div className="text-[20px] font-semibold">Total</div>
                <div className="text-green-500 text-[22px]">{total}</div>
              </div>
            </div>
            <div className="flex justify-center w-[85%] m-[auto] mt-[10px]">
              <button className="bg-green-400 w-[100%] p-[5px] text-[white]" onClick={()=>toast.success("order placed...")}>
                Place Order
              </button>
            </div>
          </>
        ) : (
          <div className="showCart">
            <p className="text-center text-green-500 text-[25px]">Empty Cart</p>
          </div>
        )}
      </div>
    </>
  );
}
