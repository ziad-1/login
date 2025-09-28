import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
export default function Cart({phonesData,setPhones}) {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (phone) => {
    const index = cart.findIndex((item) => item.name === phone.name);
    if (index !== -1) {
      const updatedCart = [...cart];
      updatedCart[index].qty += 1;
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...phone, qty: 1 }]);
    }
  };

  const deleteFromCart = (indexToDelete) => {
    const areYouSure = confirm("Are you sure?");
    if (areYouSure) {
      const updatedCart = [...cart];
      updatedCart.splice(indexToDelete, 1);
      setCart(updatedCart);
    }
  };

  const incrementQty = (index) => {
    const updatedCart = [...cart];
    updatedCart[index].qty += 1;
    setCart(updatedCart);
  };

  const decrementQty = (index) => {
    const updatedCart = [...cart];
    if (updatedCart[index].qty > 1) {
      updatedCart[index].qty -= 1;
      setCart(updatedCart);
    } else {
      deleteFromCart(index);
    }
  };

  return (
    <div className="cart w-full flex">
      <div className="left w-[70%] h-full">
        <h1 className="p-7">Your phones bill : </h1>
        <hr />
        <table className="table w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Item Name</th>
              <th>Item Price</th>
              <th>Item Qty</th>
              <th>Item Total</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cart.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center p-4">
                  Cart is empty.
                </td>
              </tr>
            ) : (
              cart.map((el, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{el.name}</td>
                  <td>${el.price}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button
                        className="btn btn-sm"
                        onClick={() => decrementQty(index)}
                      >
                        –
                      </button>
                      {el.qty}
                      <button
                        className="btn btn-sm"
                        onClick={() => incrementQty(index)}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>${el.price * el.qty}</td>
                  <td>
                    <button
                      className="btn btn-error btn-sm"
                      onClick={() => deleteFromCart(index)}
                    >
                      Del
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="right w-[30%] h-full flex flex-col border-l-1">
        <div className="flex justify-between items-center">
          <h1 className="p-7">Phones available:</h1>
          <Link to='/admin' className="btn btn-primary mr-3.5">Admin Panel</Link>
        </div>
        <hr />
        {phonesData.map((el, index) => (
          <div
            key={index}
            className="w-[90%] m-4 p-3 shadow rounded-2xl border"
          >
            <h5>{el.name}</h5>
            <div className="flex justify-between items-center">
              <p>Price: ${el.price}</p>
              <button
                className="btn btn-success"
                onClick={() => addToCart(el)}
              >
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
