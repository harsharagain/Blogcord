import { Link } from "react-router-dom"
import logo from "../assets/logo.png"

function Footer() {
  const footerLinks = [
    {
      title: "Product",
      links: [
        { name: "Explore", path: "/#explore" },
        { name: "Write a Story", path: "/write" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About", path: "/about" },
        { name: "Our Story", path: "/our-story" },
        { name: "Contact", path: "/contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Blog", path: "/blog" },
        { name: "Help Center", path: "/help" },
        { name: "Community", path: "/community" },
        { name: "Feedback", path: "/feedback" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Terms of Service", path: "/terms" },
        { name: "Privacy Policy", path: "/privacy" },
        { name: "Cookie Policy", path: "/cookies" },
      ],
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

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-500">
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
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-gray-500 transition-colors hover:text-black"
                    >
                      {link.name}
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