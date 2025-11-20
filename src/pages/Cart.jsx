import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";




const Cart = () => {

  const {cart} = useSelector((state) => state);
  console.log("Printing Cart");
  console.log(cart);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect( () => {
    setTotalAmount( cart.reduce( (acc, curr) => acc + curr.price,0) );
  }, [cart])

  return (
    <div>
  {
    cart.length > 0  ? 
    (<div className="flex gap-20 mt-10 mb-10">


      <div className="w-[40%] ml-60 h-[80vh] p-4">
        {
          cart.map( (item,index) => {
            return <CartItem key={item.id} item={item} itemIndex={index} />
          } )
        }
      </div>

      <div className="flex flex-col justify-between">

        <div>
          <div className="text-green-600 text-2xl">Your Cart</div>
          <div className="text-green-600 text-5xl">Summary</div>
          <p>
            <span className="mt-6">Total Items: {cart.length}</span>
          </p>
        </div>

        <div className=" flex flex-col mb-10 gap-5 ">
          <p className="font-bold">Total Amount: ${totalAmount}</p>
          <button className="font-bold bg-green-600 text-white px-4 py-2 rounded-md hover:bg-white hover:text-green-500 border-2 border-green-500">
            CheckOut Now
          </button>
        </div>

      </div>


    </div>) : 
    (<div className="flex justify-center items-center flex-col mt-60 gap-4">
      <h1 className="bold  justify-center items-center">Your Cart is Empty!</h1>
      <Link to={"/"} className=" justify-center items-center ">
        <button className=" bg-green-500 text-white px-4 py-2 rounded-md hover:bg-white hover:text-green-500 border-2 border-green-500">
          Shop Now
        </button>
      </Link>
    </div>)
  }
    </div>
  );
};

export default Cart;
