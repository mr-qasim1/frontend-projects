import { IoAppsOutline } from "react-icons/io5";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { BsCupHot } from "react-icons/bs";
import { CiBowlNoodles } from "react-icons/ci";
import { MdOutlineFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
export function Catogries({ Customonclick }) {
  const assets = {
    first_box: {
      apps: <IoAppsOutline className="w-[40px] h-[40px] text-green-600" />,
      info: "ALL",
    },

    second_box: {
      apps: (
        <MdOutlineFreeBreakfast className="w-[40px] h-[40px] text-green-600" />
      ),
      info: "breakfast",
    },
    third_box: {
      apps: <BsCupHot className="w-[40px] h-[40px] text-green-600" />,
      info: "soups",
    },
    fourth_box: {
      apps: <CiBowlNoodles className="w-[40px] h-[40px] text-green-600" />,
      info: "pasta",
    },
    fifth_box: {
      apps: <MdOutlineFoodBank className="w-[40px] h-[40px] text-green-600" />,
      info: "Main-course",
    },
    sixth_box: {
      apps: <GiFullPizza className="w-[40px] h-[40px] text-green-600" />,
      info: "pizza",
    },

    seventh_box: {
      apps: <GiHamburger className="w-[40px] h-[40px] text-green-600" />,
      info: "burger",
    },
  };
  const arr = [
    assets.first_box,
    assets.second_box,
    assets.third_box,
    assets.fourth_box,
    assets.fifth_box,
    assets.sixth_box,
    assets.seventh_box,
  ];
  return (
    <div className="flex justify-center gap-[15px]  w-[85%] m-auto flex-wrap">
      {arr.map((value, index) => {
        return (
          <div
            className="w-[100px] h-[100px] bg-[white] flex flex-col justify-center items-center shadow-xl rounded-lg hover:bg-green-200 gap:10px"
            key={index}
            onClick={() => Customonclick(value.info)}
          >
            {value.apps}
            <p className="text-grey-600 font-[bold]">{value.info}</p>
          </div>
        );
      })}
    </div>
  );
}
