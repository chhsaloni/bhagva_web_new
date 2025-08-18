import { Link } from "react-router-dom";
import { SaffronButton } from "src/components/common/Button";
import { Blog } from "src/types/types";

interface BlogCardProps {
    blog: Blog;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog }) => {
    return (
        <div className="rounded-xl overflow-hidden shadow-md bg-white hover:shadow-lg transition border">
            <img
                src={blog.banner}
                alt={blog.title}
                className="w-full h-[220px] object-cover rounded-t-xl"
            />
            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 leading-snug line-clamp-2">
                    {blog.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                    {blog.excerpt}
                </p>

                {/* 👇 Author + Date */}
                <div className="flex items-center gap-2 mt-4">
                    <img
                        src={blog.authorImage}
                        alt={blog.author}
                        className="w-8 h-8 rounded-full"
                    />
                    <div>
                        <p className="text-sm font-medium">{blog.author}</p>
                        <p className="text-xs text-gray-500">
                            {new Date(blog.date).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                            })}
                        </p>
                    </div>
                </div>
            </div>
            <div className="px-4 pb-4">
                <Link to={`/blogs/${blog.id}`}>
                    <SaffronButton className="h-8 text-xs shadow-md">
                        Read full Blog
                    </SaffronButton>
                </Link>
            </div>
        </div>
    );
};

export default BlogCard;
