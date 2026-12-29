import { useParams } from "react-router-dom";
import { posts } from "../data/posts";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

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

      <article className="mx-auto max-w-3xl px-6 py-12">
        {post.coverImage && (
          <img
            src={post.coverImage}
            alt={post.title}
            className="mt-8 aspect-video w-full rounded-xl object-cover"
          />
        )}

        <h1 className="mt-8 text-4xl font-bold leading-tight">{post.title}</h1>
      <div className="mt-10 space-y-6 text-base leading-8 text-gray-700">
        {post.content.split("\n\n").map((paragraph, index) => 
        paragraph.startsWith('##') ? (
          <h2 key={index} className="pt-4 text-2xl font-bold text-gray-900">
            {paragraph.replace("##", "").trim()}
          </h2>
        ) : (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
        <div className="flex items-center justify-between mt-6">
          <span className="text-sm text-gray-500">By {post.author}</span>
          <time dateTime={post.createdAt} className="text-sm text-gray-500">
            {post.createdAt}
          </time>
        </div>
      </article>

      <Footer />
    </>
  );
}

export default PostDetail;
