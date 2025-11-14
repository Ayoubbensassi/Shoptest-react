import viteLogo from "/vite.svg";
import { Link } from "react-router-dom";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

export default function Header({ items, toggleVisible }) {
  return (
    <header className="glass fixed top-0 left-0 right-0 z-50 m-4 mx-6">
      <div className="flex justify-between items-center px-6 py-4">
        <div className="flex items-center space-x-4">
          <img 
            src={viteLogo} 
            className="w-10 h-10 animate-float" 
            alt="Vite logo" 
          />
          <span className="text-white font-bold text-xl" style={{
            background: 'linear-gradient(to right, #FFE6EA, #E6B3C0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            ShopGlass
          </span>
        </div>
        
        <nav className="hidden md:flex space-x-8">
          <Link 
            to="/" 
            className="text-white transition-all duration-300 font-medium relative group"
            style={{ '--hover-color': '#FFE6EA' }}
            onMouseEnter={(e) => e.target.style.color = '#FFE6EA'}
            onMouseLeave={(e) => e.target.style.color = 'white'}
          >
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{
              background: 'linear-gradient(to right, #FFE6EA, #E6B3C0)'
            }}></span>
          </Link>
          <Link 
            to="/about" 
            className="text-white transition-all duration-300 font-medium relative group"
            onMouseEnter={(e) => e.target.style.color = '#FFE6EA'}
            onMouseLeave={(e) => e.target.style.color = 'white'}
          >
            About
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{
              background: 'linear-gradient(to right, #FFE6EA, #E6B3C0)'
            }}></span>
          </Link>
          <Link 
            to="/contact" 
            className="text-white transition-all duration-300 font-medium relative group"
            onMouseEnter={(e) => e.target.style.color = '#FFE6EA'}
            onMouseLeave={(e) => e.target.style.color = 'white'}
          >
            Contact
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{
              background: 'linear-gradient(to right, #FFE6EA, #E6B3C0)'
            }}></span>
          </Link>
          <Link 
            to="/login" 
            className="glass-pink px-4 py-2 rounded-full text-white hover-pink font-medium"
          >
            Login
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <button 
            onClick={toggleVisible}
            className="glass-pink p-3 rounded-full hover-pink animate-pulse-pink relative"
          >
            <ShoppingCartIcon className="w-6 h-6 text-white" />
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold animate-bounce" style={{
                background: 'linear-gradient(to right, #FFE6EA, #E6B3C0)'
              }}>
                {items.length}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
