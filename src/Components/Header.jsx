import { useState } from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/data";
import Navbar from "./Navbar";
import { UserButton, useClerk } from "@clerk/clerk-react";
import { useAppContext } from "../context/AppContext";

const Header = () => {
  const [menuOpened, setMenuOpened] = useState(false);
  const { openSignIn } = useClerk();
  const { navigate, user, cartCount } = useAppContext();

  const toggleMenu = () => setMenuOpened(!menuOpened);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-3 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-padd-container flexBetween">
        {/* Logo */}
        <div className="flex flex-1 items-end">
          <Link to="/" className="flex items-end gap-2 hover:scale-105 transition-transform" onClick={toggleMenu}>
            <img src={assets.logoImg} alt="Foodie Fiesta Logo" className="h-12" />
            <div className="hidden sm:block">
              <span className="font-extrabold text-3xl relative top-1 left-1 text-gray-900">
                Foodie
              </span>
              <span className="font-extrabold text-xs relative left-1.5 tracking-[10px] uppercase bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                Fiesta
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Navbar */}
        <div className="hidden lg:flex flex-1 flexCenter">
          <Navbar />
        </div>

        {/* Right Section */}
        <div className="flex flex-1 items-center justify-end gap-4 lg:gap-8">
          
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 rounded-full hover:bg-gray-100 transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
          >
            <img
              src={menuOpened ? assets.menuClose : assets.menu}
              alt={menuOpened ? "Close menu" : "Open menu"}
              className="w-8 h-8"
            />
          </button>

          {/* Cart */}
          <Link 
            to="/cart" 
            className="relative w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <img src={assets.cartAdded} alt="Shopping cart" className="w-7 h-7" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Auth */}
          <div className="flex items-center">
            {user ? (
              <UserButton 
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    userButtonBox: {
                      width: "2.5rem",
                      height: "2.5rem",
                      borderRadius: "50%",
                    },
                  },
                }}
              />
            ) : (
              <button 
                onClick={openSignIn} 
                className="btn-solid flex items-center gap-2 px-4 py-2 text-sm hover:shadow-lg transition-all"
              >
                <img src={assets.user} alt="" className="w-5 invert" />
                Login
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpened && (
        <>
          {/* Overlay */}
          <div 
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={toggleMenu}
          />
          
          {/* Menu */}
          <div className="lg:hidden fixed top-20 right-4 w-64 bg-white shadow-2xl rounded-2xl p-6 z-50 animate-in slide-in-from-top-4 duration-300">
            <nav className="flex flex-col gap-6 text-xl font-medium">
              <Link to="/" onClick={toggleMenu} className="hover:text-orange-500 transition-colors py-2">
                Home
              </Link>
              <Link to="/menu" onClick={toggleMenu} className="hover:text-orange-500 transition-colors py-2">
                Menu
              </Link>
              <Link to="/about" onClick={toggleMenu} className="hover:text-orange-500 transition-colors py-2">
                About
              </Link>
              <Link to="/contact" onClick={toggleMenu} className="hover:text-orange-500 transition-colors py-2">
                Contact
              </Link>
            </nav>
          </div>
        </>
      )}
    </header>
  );
};

export default Header;