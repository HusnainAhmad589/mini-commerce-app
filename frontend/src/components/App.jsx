import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Products from "./pages/Products";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";

import "./App.css";

function App() {
  return (
<BrowserRouter>

  <Navbar />

  <Routes>

    ...

  </Routes>
  <Footer/>

</BrowserRouter>
  );
}

export default App;