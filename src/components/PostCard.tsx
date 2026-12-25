import type { Post } from "../types/Post";

type PostCardProps = {
  post: Post;
};

function PostCard({ post }: PostCardProps) {
  return (
    <div className="">
      <img src={post.coverImage} className="w-full" alt={post.title} />
      <div className="text-xl text-black">{post.title}</div>
      <div className="text-sm text-gray-500">{post.description}</div>
      <div className="text-gray-500">{post.author}</div>
    </div>
  );
}

export default PostCard;
