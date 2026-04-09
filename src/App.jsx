import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import AddressForm from "./pages/AddressForm";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import MyOrders from "./pages/MyOrders";
import Header from "./Components/Header";
import Footer from "./Components/Footer";

const App = () => {
  return (
    <main className="overflow-x-hidden text-textColor relative33">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
         <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/address-form" element={<AddressForm />} />
        <Route path="/my-orders" element={<MyOrders />} />
      </Routes>

      <Footer />
    </main>
  );
};

export default App;