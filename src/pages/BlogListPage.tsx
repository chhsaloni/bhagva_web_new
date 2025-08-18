import { blogs } from "src/data/blog";
import BlogCard from "src/components/ui/Blog/BlogCart";

const BlogsList: React.FC = () => {
    const sortedBlogs = [...blogs].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return (
        <section className="my-10 px-4 max-w-6xl mx-auto">
            <div className="flex justify-between items-center pb-2">
                <h2 className="text-2xl">Blog Spot</h2>
            </div>
            <hr className="border-t border-orange-200 mb-4" />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {sortedBlogs.map((blog) => (
                    <BlogCard key={blog.id} blog={blog} />
                ))}
            </div>
        </section>
    );
};

export default BlogsList;
