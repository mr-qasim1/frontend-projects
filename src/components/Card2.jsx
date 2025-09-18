import image17 from "./assets/image17.avif";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { deleteItem, minusQuantity, plusQuantity } from "../redux/cartSlice";
export function Card2({ id, name, price, image, qty }) {
  
  let dispatch = useDispatch();
  return (
    <>
      <div className="flex items-center justify-between p-[10px] shadow-xl w-[95%] m-auto mt-[10px]">
        <div className="flex items-center gap-[15px]">
          <div className="w-[130px] h-[70px] flex rounded-[10px] overflow-hidden shadow-xl">
            <img src={image} className="w-[100%] h-[100%] object-cover" />
          </div>
          <div>
            <p className="font-[bold] text-[black]">{name}</p>
            <button
              className="border-[1.5px] p-[9px] pt-[2px] pb-[2px]  rounded-tl-[15px] rounded-bl-[15px] border-r-0 border-green-600 text-green-600  shadow-xl hover:bg-gray-300 font-bold"
              onClick={() => dispatch(minusQuantity({ id }))}
            >
              -
            </button>
            <button className="border-[1.5px] p-[9px] border-l-0 border-r-0 border-green-600 text-green-600 shadow-xl hover:bg-gray-300 pt-[2px] pb-[2px]">
              {qty}
            </button>
            <button
              className="border-[1.5px] p-[9px] border-l-0 rounded-tr-[15px] rounded-br-[15px] border-green-600 text-green-600 shadow-xl hover:bg-gray-300 pt-[2px] pb-[2px]"
              onClick={() => dispatch(plusQuantity({ id }))}
            >
              +
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-[16px] items-end">
          <p className="text-green-600">{`Rs${price}/-`}</p>
          <button className="text-red-400 text-[20px]">
            <RiDeleteBin6Line
              onClick={() => {
                dispatch(deleteItem(id));
              }}
            />
          </button>
        </div>
      </div>
    </>
  );
}
