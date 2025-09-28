import { BrowserRouter, Route, Routes } from "react-router-dom";
import Cart from "./pages/Cart";
import Admin from "./pages/Admin";
import { useState, useEffect } from "react";
import Login from "./pages/Login";
import { Toaster } from "react-hot-toast";

export default function App() {
  const [phones, setPhones] = useState(() => {
    const savedPhones = localStorage.getItem('phones');
    return savedPhones ? JSON.parse(savedPhones) : [
      { name: "iphone 11", price: 500 },
      { name: "iphone 12", price: 550 },
      { name: "iphone 13", price: 600 },
      { name: "iphone 14", price: 650 },
    ];
  });

  useEffect(() => {
    localStorage.setItem('phones', JSON.stringify(phones));
  }, [phones]);

  const addNewPhone = (name, price) => {
    setPhones([...phones, { name, price: Number(price) }]);
  };

  return (
    <div className="app">
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/">
            <Route index element={<Cart phonesData={phones} setPhones={setPhones}/>} />
            <Route path="/admin" element={<Admin phonesData ={phones} setPhones={setPhones} />} />
            <Route path="/login" element={<Login />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
