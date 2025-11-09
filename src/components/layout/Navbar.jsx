import { useState } from "react";
import Button from "../ui/Button"; // از دکمه‌ی عمومی استفاده می‌کنیم

const Navbar = () => {
  // وضعیت باز یا بسته بودن منوی موبایل
  const [isOpen, setIsOpen] = useState(false);

  // لینک‌ها رو به‌صورت آرایه نگه می‌داریم تا راحت‌تر تغییرشون بدیم
  const links = [
    { title: "Home", href: "#" },
    { title: "Countries", href: "#countries" },
    { title: "Duration", href: "#how-long" },
    { title: "Examples", href: "#examples" },
  ];

  // تابع باز و بسته کردن منو
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar-container">
      {/* دکمه همبرگری در حالت موبایل */}
      <div className="hamburger" onClick={toggleMenu}>
        ☰
      </div>

      {/* لینک‌ها */}
      <ul className={`navbar ${isOpen ? "active" : ""}`}>
        {links.map((link, i) => (
          <li key={i}>
            <a href={link.href}>{link.title}</a>
          </li>
        ))}
      </ul>

      {/* دکمه سمت راست */}
      <Button text="Get Started" href="#" />

      {/* بک‌دراپ برای موبایل */}
      {isOpen && <div className="menu-backdrop" onClick={toggleMenu}></div>}
    </nav>
  );
};

export default Navbar;
