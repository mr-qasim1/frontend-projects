import image1 from "./assets/image1.avif";
import image2 from "./assets/image2.avif";
import image3 from "./assets/image3.avif";
import image4 from "./assets/image4.avif";
import image5 from "./assets/image5.avif";
import image6 from "./assets/image6.avif";
import image7 from "./assets/image7.avif";
import image8 from "./assets/image8.avif";
import image9 from "./assets/image9.avif";
import image10 from "./assets/image10.avif";
import image11 from "./assets/image11.avif";
import image12 from "./assets/image12.avif";
import image13 from "./assets/image13.avif";
import image14 from "./assets/image14.webp";
import image15 from "./assets/image15.avif";
import image16 from "./assets/image16.avif";
import image17 from "./assets/image17.avif";
import image18 from "./assets/image18.avif";
import image19 from "./assets/image19.avif";
import image20 from "./assets/image20.avif";
import image21 from "./assets/image21.avif";
import image22 from "./assets/image22.avif";
import image23 from "./assets/image23.avif";
import image24 from "./assets/image24.avif";
import image25 from "./assets/image25.avif";
import { useContext } from "react";
import { dataContext } from "../context/UserContext";
import { useDispatch } from "react-redux";
import { AddItem } from "../redux/cartSlice";
import { toast } from "react-toastify";
 export const food_items = [
  {
    id: 1,
    food_name: "Pancakes",
    food_category: "breakfast",
    food_type: "veg",
    food_quantity: 1,
    food_image: image1,
    price: 499,
  },
  {
    id: 2,
    food_name: "Chicken Soup",
    food_category: "soups",
    food_type: "non_veg",
    food_quantity: 1,
    food_image: image2,
    price: 399,
  },
  {
    id: 3,
    food_name: "Minestrone Soup",
    food_category: "soups",
    food_type: "veg",
    food_quantity: 1,
    food_image: image3,
    price: 349,
  },
  {
    id: 4,
    food_name: "Spaghetti Carbonara",
    food_category: "pasta",
    food_type: "non_veg",
    food_quantity: 1,
    food_image: image4,
    price: 999,
  },
  {
    id: 5,
    food_name: "Veg Alfredo Pasta",
    food_category: "pasta",
    food_type: "veg",
    food_quantity: 1,
    food_image: image5,
    price: 899,
  },
  {
    id: 6,
    food_name: "Chicken Alfredo Pasta",
    food_category: "pasta",
    food_type: "non_veg",
    food_quantity: 1,
    food_image: image6,
    price: 1099,
  },
  {
    id: 7,
    food_name: "Paneer Butter Masala",
    food_category: "Main-course",
    food_type: "veg",
    food_quantity: 1,
    food_image: image7,
    price: 799,
  },
  {
    id: 8,
    food_name: "Chicken Biryani",
    food_category: "Main-course",
    food_type: "non_veg",
    food_quantity: 1,
    food_image: image8,
    price: 1199,
  },
  {
    id: 9,
    food_name: "Margherita Pizza",
    food_category: "pizza",
    food_type: "veg",
    food_quantity: 1,
    food_image: image9,
    price: 649,
  },
  {
    id: 10,
    food_name: "Pepperoni Pizza",
    food_category: "pizza",
    food_type: "non_veg",
    food_quantity: 1,
    food_image: image10,
    price: 749,
  },
  {
    id: 11,
    food_name: "Veggie Burger",
    food_category: "burger",
    food_type: "veg",
    food_quantity: 1,
    food_image: image11,
    price: 499,
  },
  {
    id: 12,
    food_name: "Chicken Burger",
    food_category: "burger",
    food_type: "non_veg",
    food_quantity: 1,
    food_image: image12,
    price: 599,
  },
  {
    id: 13,
    food_name: "Tomato Soup",
    food_category: "soups",
    food_type: "veg",
    food_quantity: 1,
    food_image: image13,
    price: 299,
  },
  {
    id: 14,
    food_name: "Egg Sandwich",
    food_category: "breakfast",
    food_type: "non_veg",
    food_quantity: 1,
    food_image: image14,
    price: 349,
  },
  {
    id: 15,
    food_name: "Mushroom Soup",
    food_category: "soups",
    food_type: "veg",
    food_quantity: 1,
    food_image: image15,
    price: 349,
  },
  {
    id: 16,
    food_name: "Chicken Tikka Masala",
    food_category: "Main-course",
    food_type: "non_veg",
    food_quantity: 1,
    food_image: image16,
    price: 1199,
  },
  {
    id: 17,
    food_name: "Cheese Omelette",
    food_category: "breakfast",
    food_type: "non_veg",
    food_quantity: 1,
    food_image: image17,
    price: 399,
  },
  {
    id: 18,
    food_name: "Fettuccine Alfredo",
    food_category: "pasta",
    food_type: "veg",
    food_quantity: 1,
    food_image: image18,
    price: 949,
  },
  {
    id: 19,
    food_name: "Garlic Bread",
    food_category: "pizza",
    food_type: "veg",
    food_quantity: 1,
    food_image: image19,
    price: 299,
  },
  {
    id: 20,
    food_name: "Fish and Chips",
    food_category: "Main-course",
    food_type: "non_veg",
    food_quantity: 1,
    food_image: image20,
    price: 1099,
  },
  {
    id: 21,
    food_name: "Hash Browns",
    food_category: "breakfast",
    food_type: "veg",
    food_quantity: 1,
    food_image: image21,
    price: 249,
  },
  {
    id: 22,
    food_name: "Vegetable Soup",
    food_category: "soups",
    food_type: "veg",
    food_quantity: 1,
    food_image: image22,
    price: 329,
  },
  {
    id: 23,
    food_name: "Egg Fried Rice",
    food_category: "Main-course",
    food_type: "non_veg",
    food_quantity: 1,
    food_image: image23,
    price: 599,
  },
  {
    id: 24,
    food_name: "Hawaiian Pizza",
    food_category: "pizza",
    food_type: "non_veg",
    food_quantity: 1,
    food_image: image24,
    price: 799,
  },
  {
    id: 25,
    food_name: "Pasta Primavera",
    food_category: "pasta",
    food_type: "veg",
    food_quantity: 1,
    food_image: image25,
    price: 899,
  },
];
export function Card({ items }) {
  const { filteredItems, searchTerm } = useContext(dataContext);
  let dispatch = useDispatch()
  let { information, setInformation } = useContext(dataContext)
  function handleChange() {
    if (information === false) {
      setInformation(true)
    }
   
  }

  // agar search ho raha hai to filteredItems dikhaye
   const displayItems = searchTerm ? filteredItems : items;
  return (
    <>
      <div className=" flex flex-wrap gap-[20px] w-[85%] m-[auto] mt-[20px] ">
        { displayItems.map((value, index) => {
          return (
            <div
              className="flex flex-col p-[10px] bg-[white] w-[100%] md:w-[22%] m-auto h-[350px] rounded-[10px] shadow-xl border-[white] border-[3px] hover:border-green-300  hover:scale-102 hover:-translate-y-2 hover:shadow-xl"
              key={index}
            >
              <div className="w-[80%px] h-[200px] overflow-hidden rounded-[10px]">
                <img
                  src={value.food_image}
                  className="w-[100%] h-[100%] object-cover"
                />
              </div>
              <div>
                <p className="mt-[10px] text-grey-600 font-[bold] text-[23px]">
                  {value.food_name}
                </p>
              </div>
              <div className="flex flex-wrap justify-between mt-[9px]">
                <div>
                  <p className="text-[green]">Rs {value.price}/-</p>
                </div>
                <div>
                  <p className="text-[green]">{value.food_type}/-</p>
                </div>
              </div>
              <div className="flex justify-center mt-[15px]">
                <button
                  className="bg-green-400 hover:bg-green-500 text-[white] w-[100%] h-[32px] rounded-[7px]"
                  type="button"
                  onClick={() => { dispatch(AddItem({ id: value.id, name: value.food_name, catogery: value.food_category, type: value.food_type, image: value.food_image, price: value.price, quantity: value.food_quantity })), handleChange();}}>
                  Add to Dish
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
} 
