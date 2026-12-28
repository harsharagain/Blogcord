import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import PostCard from "../components/PostCard";
import Footer from "../components/Footer"
import { posts } from "../data/posts";

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section
          id="explore"
          className="mx-auto max-w-7xl px-6 py-16 scroll-mt-5"
        >
          <div className="mb-10">
            <h2 className="text-3xl font-bold md:text-5xl">Explore Stories</h2>
            <p className="mt-2 text-gray-500">
              Discover ideas, perspectives and stories from our community.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Home;
