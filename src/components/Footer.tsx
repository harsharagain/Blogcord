import { Link } from "react-router-dom"
import logo from "../assets/logo.png"

function Footer() {
  const footerLinks = [
    {
      title: "Product",
      links: ["Explore", "Write a Story"],
    },
    {
      title: "Company",
      links: ["About", "Our Story", "Contact"],
    },
    {
      title: "Resources",
      links: ["Blog", "Help Center", "Community", "Feedback"],
    },
    {
      title: "Legal",
      links: ["Terms of Service", "Privacy Policy", "Cookie Policy"],
    },
  ];

  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Brand and navigation */}
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/">
              <img src={logo} alt="Blogcord" className="w-40" />
            </Link>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-gray-500">
              A place to share ideas, discover perspectives, and tell stories
              that matter.
            </p>
          </div>

          {/* Navigation links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-sm font-semibold text-gray-900">
                {group.title}
              </h3>

              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <Link
                      to="/"
                      className="text-sm text-gray-500 transition-colors hover:text-black"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-gray-200 pt-6">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Blogcord. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;