import { Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./compo/headers/header";
import Home from "./pages/home";
import Contact from "./pages/contact";
import About from "./pages/about";
import { useState } from "react";
import CartDrop from "./compo/directory/chartDrop";
import Login from "./pages/login";
import ParticlesBackground from "./components/ParticlesBackground";

function App() {
  const [items, setItems] = useState([]);
  const [visible, setVisible] = useState(false);
  const toggleVisible = () => {
    setVisible(!visible);
  };
  const add = (item) => {
    const product = items.find((elm) => elm.id === item.id);
    if (product) {
      product.quantity += 1;
      setItems([...items.filter((elm) => elm.id !== item.id), product]);
    } else {
      setItems([...items, { ...item, quantity: 1 }]);
    }
    console.log(items);
  };
  return (
    <div className="min-h-screen relative">
      <ParticlesBackground />
      <div className="relative z-10">
        <Header items={items} toggleVisible={toggleVisible} />
        {visible ? <CartDrop carts={items} /> : ""}

        <Routes>
          <Route path="/" element={<Home add={add} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
