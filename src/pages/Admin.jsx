import axios from "axios";
import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Admin({ phonesData, setPhones }) {
  const navigate = useNavigate();
  useEffect(() => {
    const jwt = sessionStorage.getItem("jwt");
    if (!jwt) {
      navigate("/login");
    } else {
      let domain = "http://82.112.241.233:1993";
      let endPoint = "/api/users/me";
      let url = domain + endPoint;
      axios
        .get(url, {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        })
        .then((res) => {})
        .catch((err) => {
          sessionStorage.clear();
          navigate("/login");
        });
    }
  }, []);

  const nameFromInput = useRef();
  const priceFromInput = useRef();
  const addPhone = () => {
    let newName = nameFromInput.current.value;
    let newPrice = priceFromInput.current.value;
    let newObject = { name: newName, price: newPrice };
    let copy = [...phonesData];
    copy.push(newObject);
    setPhones(copy);
    nameFromInput.current.value = "";
    priceFromInput.current.value = "";
  };
  const deleteFromCart = (indexToDelete) => {
    const areYouSure = confirm("Are you sure?");
    if (areYouSure) {
      const updatedCart = [...phonesData];
      updatedCart.splice(indexToDelete, 1);
      setPhones(updatedCart);
    }
  };
  const editPhoneInfo = (index) => {
    let newNameValue = prompt("enter new phone name");
    let newPriceValue = prompt("enter new price");
    let copy = [...phonesData];
    if (newNameValue == "" && newPriceValue == "") {
      alert("please fill the values !");
    } else {
      copy[index].name = newNameValue;
      copy[index].price = newPriceValue;
      setPhones(copy);
    }
  };
  const logOut = () => {
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <div className="admin w-full flex flex-col justify-center items-center">
      <Link
        to="/"
        className="w-[200px] mt-7 bg-gradient-to-r from-purple-600 via-purple-400 to-blue-500 text-white px-4 py-2 font-bold rounded-md hover:opacity-80 cursor-pointer text-center"
      >
        Back
      </Link>
      <button onClick={logOut} className="w-[200px] mt-7 bg-gradient-to-r from-purple-600 via-purple-400 to-blue-500 text-white px-4 py-2 font-bold rounded-md hover:opacity-80 cursor-pointer text-center">log out</button>
      <div  className="max-w-md mx-auto mt-7 relative overflow-hidden z-10 bg-gray-800 p-8 rounded-lg shadow-md before:w-24 before:h-24 before:absolute before:bg-purple-600 before:rounded-full before:-z-10 before:blur-2xl after:w-32 after:h-32 after:absolute after:bg-sky-400 after:rounded-full after:-z-10 after:blur-xl after:top-24 after:-right-12">
        <h2 className="text-2xl font-bold text-white mb-6">add new phone</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-300">
            phone name
          </label>
          <input
            ref={nameFromInput}
            className="mt-1 p-2 w-full bg-gray-700 border border-gray-600 rounded-md text-white"
            type="text"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-300">
            phone price
          </label>
          <input
            ref={priceFromInput}
            className="mt-1 p-2 w-full bg-gray-700 border border-gray-600 rounded-md text-white"
            name="price"
            type="number"
          />
        </div>
        <div className="flex justify-end">
          <button
            onClick={() => {
              addPhone();
            }}
            className="bg-gradient-to-r from-purple-600 via-purple-400 to-blue-500 text-white px-4 py-2 font-bold rounded-md hover:opacity-80 cursor-pointer"
          >
            add phone
          </button>
        </div>
      </div>
      <table className="table w-full">
        <thead>
          <tr>
            <th>#</th>
            <th>Item Name</th>
            <th>Item Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {phonesData.map((el, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{el.name}</td>
              <td>${el.price}</td>
              <td className="flex gap-2">
                <button
                  onClick={() => {
                    deleteFromCart(index);
                  }}
                  className="btn btn-error btn-sm"
                >
                  Del
                </button>
                <button
                  onClick={() => {
                    editPhoneInfo(index);
                  }}
                  className="btn btn-primary btn-sm"
                >
                  edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
