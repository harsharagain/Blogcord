import { Link } from "react-router-dom";
import image from "../assets/image.png";

function Hero() {
  return (
    <section className="flex min-h-[calc(100svh-4rem)] items-center">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-2">
        <div className="flex flex-col justify-center">
          <div className="max-w-xl pb-7 text-5xl font-bold leading-none md:text-7xl">
            Ideas deserve a place to grow
          </div>
          <div className="text-lg max-w-xl text-gray-500 mb-3">
            Discover fresh perspectives, explore ideas that inspire you, and
            share your own stories with the world.
          </div>
          <div className="my-4 flex flex-wrap gap-3">
            <Link
              to="/register"
              className="text-lg bg-blue-500 text-white rounded-4xl px-8 py-3 font-bold mr-3 hover:opacity-80"
            >
              Start Writing
            </Link>
            <Link
              to="/#explore"
              className="text-lg bg-black text-white rounded-4xl px-8 py-3 font-bold hover:opacity-80"
            >
              Explore Stories
            </Link>
          </div>
        </div>
        <div className="flex justify-center">
          <img 
            src={image} 
            alt="Blogcord Illustration" 
            className="w-full max-w-lg object-contain"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
