import type { Post } from "../types/Post";

type PostCardProps = {
  post: Post;
};

function PostCard({ post }: PostCardProps) {
  return (
    <article className="group cursor-pointer overflow-hidden rounded-xl border border-gray-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      <img
        src={post.coverImage}
        alt={post.title}
        className="h-48 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-bold text-black transition-colors group-hover:text-blue-600">
          {post.title}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          {post.description}
        </p>

        <div className="mt-5 flex items-center justify-between text-sm text-gray-500">
          <span>{post.author}</span>
          <time dateTime={post.createdAt}>{post.createdAt}</time>
        </div>
      </div>

    </article>
  );
}

export default PostCard;
