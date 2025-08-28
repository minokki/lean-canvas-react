import { NavLink } from "react-router-dom";
import { FaHome, FaInfoCircle, FaEnvelope } from "react-icons/fa";
function Header() {
  const navItems = [
    { id: "home", label: "Home", icon: <FaHome />, to: "/" },
    { id: "about", label: "About", icon: <FaInfoCircle />, to: "/about" },
    { id: "contact", label: "Contanct", icon: <FaEnvelope />, to: "/contact" },
  ];
  return (
    <header className="bg-gray-800 text-white px-4">
      <div className="container mx-auto flex justify-between items-center h-14">
        <div>Lean Canvas</div>
        <nav className="space-x-4">
          {navItems.map((item) => (
            <NavLink key={item.id} to={item.to} className="hover:text-gray-300">
              {item.label}
            </NavLink>
          ))}
          <a href="#" className="hover:text-gray-300">
            home
          </a>
          <a href="#">abput</a>
          <a href="#">contact</a>
        </nav>
        <button>토이프로젝트</button>
      </div>
    </header>
  );
}

export default Header;
