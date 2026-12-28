import { Link } from "react-router-dom"
import logo from "../assets/logo.png"

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="">
          <Link to="/">
            <img src={logo} alt="Blogcord" className="w-40" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-500">
            A place to share ideas, discover perspectives, and tell stories
          that matter.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer