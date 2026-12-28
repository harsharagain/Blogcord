import { Link } from "react-router-dom";
import image from "../assets/image.png";

function Hero() {
  return (
    <section className="flex min-h-[calc(100svh-4rem)] items-center py-10 md:py-0">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-3 md:gap-10 px-6 md:grid-cols-2">
        <div className="order-2 flex flex-col justify-center md:order-1">
          <div className="max-w-xl pb-5 text-4xl font-bold leading-tight md:pb-7 md:text-7xl">
            Ideas deserve a place to grow
          </div>
          <div className="text-lg max-w-xl text-gray-500 mb-3">
            Discover fresh perspectives, explore ideas that inspire you, and
            share your own stories with the world.
          </div>
          <div className="my-4 flex flex-wrap items-center gap-3">
            <Link
              to="/register"
              className="rounded-4xl bg-blue-500 px-4 py-3 text-sm font-bold text-white hover:opacity-80 sm:px-8 sm:text-lg"
            >
              Start Writing
            </Link>
            <Link
              to="/#explore"
              className="rounded-4xl bg-black px-4 py-3 text-sm font-bold text-white hover:opacity-80 sm:px-8 sm:text-lg"
            >
              Explore Stories
            </Link>
          </div>
        </div>
        <div className="order-1 flex justify-center md:order-2">
          <img 
            src={image} 
            alt="Blogcord Illustration" 
            className="w-full max-w-60 object-contain sm:max-w-sm md:max-w-lg"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
