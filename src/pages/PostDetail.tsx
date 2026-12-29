import { Link, useParams } from "react-router-dom";
import { posts } from "../data/posts";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import formatDate from "../utils/formatDate";

function PostDetail() {
  const { id } = useParams();

  const post = posts.find((post) => post.id === id);

  if (!post) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-[calc(100svh-4rem)] items-center justify-center px-6 text-center">
          <h1 className="text-4xl font-bold">Post Not Found</h1>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <article className="mx-auto max-w-3xl px-6 py-5">
        <div className="flex items-center justify-between mt-6">
          <Link
            to="./"
            className="text-sm font-semibold text-white bg-red-400 hover:opacity-80 px-5 py-2 rounded-lg"
          >
            By {post.author}
          </Link>
          <time
            dateTime={post.createdAt}
            className="text-sm text-white font-semibold bg-red-400 px-5 py-2 rounded-lg"
          >
            {formatDate(post.createdAt)}
          </time>
        </div>

        {post.coverImage && (
          <img
            src={post.coverImage}
            alt={post.title}
            className="mt-5 aspect-video w-full rounded-xl object-cover"
          />
        )}

        <h1 className="mt-5 text-4xl font-bold leading-tight text-black">
          {post.title}
        </h1>
        <p className="mt-2 text-lg text-gray-600">{post.description}</p>
        <div className="mx-auto mt-8 max-w-2xl space-y-6 text-base leading-8 text-gray-700 border-t-4 border-gray-500 pt-5">
          {post.content.split("\n\n").map((paragraph, index) =>
            paragraph.startsWith("##") ? (
              <h2
                key={index}
                className="pt-3 text-2xl font-bold text-gray-900 mb-2"
              >
                {paragraph.replace("##", "").trim()}
              </h2>
            ) : (
              <p key={index}>{paragraph}</p>
            ),
          )}
        </div>
        <a
          href={post.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block text-sm font-bold text-white bg-red-500 px-5 py-2 rounded-lg hover:opacity-80"
        >
          Read Original Article
        </a>
      </article>

      <Footer />
    </>
  );
}

export default PostDetail;
