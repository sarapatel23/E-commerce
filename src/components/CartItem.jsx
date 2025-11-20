
import {FcDeleteDatabase} from "react-icons/fc"
import { useDispatch } from "react-redux";
import { remove } from "../redux/Slices/CartSlice";
import { toast } from "react-hot-toast";

const CartItem = ({item, itemIndex}) => {
  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.success("Item Removed");
  }

  return (
    <div>

      <div className="flex justify-between gap-6 mb-6 pb-4">

        <div className="w-[400px] ">
          <img src={item.image} className="h-[150px] w-[300px] " />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="font-bold">{item.title}</h1>
          <h1>{item.description}</h1>
          <div className="flex justify-between">
            <p className="text-green-600">{item.price}</p>
            <div className="cursor-pointer"
            onClick={removeFromCart}>
              <FcDeleteDatabase/>
            </div>
          </div>
          <div className="bg-black h-[2px] w-full"></div>

        </div>


      </div>

    </div>
  );
};

export default CartItem;
