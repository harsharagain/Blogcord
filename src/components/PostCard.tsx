import type { Post } from "../types/Post";
import { Link } from "react-router-dom";
import formatDate from "../utils/formatDate";

type PostCardProps = {
  post: Post;
};

function PostCard({ post }: PostCardProps) {

  return (
    <Link
      to={`/posts/${post.id}`}
      className="cursor-pointer group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-blue-500"
    >

      {/* Cover image */}
      {post.coverImage ? (
        <img
          src={post.coverImage}
          alt={post.title}
          className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="flex aspect-video w-full items-center justify-center bg-gray-100 text-gray-400">
          No cover image
        </div>
      )}

      {/* Post details */}
      <div className="flex flex-1 flex-col p-5">
        <time dateTime={post.createdAt} className="self-start text-[12px] text-white bg-red-500 text-center py-2 px-5 font-semibold mb-2 rounded-sm">
          {formatDate(post.createdAt)}
        </time>
        <h3 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-blue-600">
          {post.title}
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-gray-500">
          {post.description}
        </p>
      </div>
    </Link>
  );
}

export default PostCard;
