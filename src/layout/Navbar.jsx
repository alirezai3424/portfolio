import { useState } from "react";
import Button from "../components/Button";
import { MenuIcon } from "lucide-react";
const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Testimonials" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 bg-transparent py-5 z-50">
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className="text-xl font-bold tracking-tight hover:text-primary"
        >
          <span className="text-primary">{"< >"}</span>ALI
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                className="px-4 py-2 text-sm hover:text-primary rounded-full hover:bg-gray-800"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        {/*Contact button */}

        <div className="hidden md:block">
          <Button size="sm">Contact Me</Button>
        </div>

        {/*Mobile menu button */}

        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="md:hidden p-2 cursor-pointer"
        >
          {isMenuOpen ? (
            "X"
          ) : (
            <a className="text-lg">
              <MenuIcon />
            </a>
          )}
        </button>
      </nav>

      {/* Mobile Menu */}

      {isMenuOpen && (
        <div className="md:hidden glass-strong rounded-lg shadow-lg shadow-primary/30 animate-fade-in">
          <div className="container mx-auto p-6 flex flex-col items-center gap-4 ">
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                className="text-lg text-gray-400 hover:text-gray-300 py-2"
              >
                {link.label}
              </a>
            ))}
            <Button>Contact Me</Button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
