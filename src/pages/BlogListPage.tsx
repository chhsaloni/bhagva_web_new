import { Link } from "react-router-dom";
import { blogs } from "src/data/blog"
import { SaffronButton } from "src/components/common/Button";

const BlogsList: React.FC = () => {
    return (
        <section className="my-10 px-4 max-w-6xl mx-auto">
            <div className="flex justify-between items-center pb-2">
                <h2 className="text-2xl ">Blog Spot</h2>
            </div>
            <hr className="border-t border-orange-200 mb-4" />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {blogs.map((blog) => (
                    <div key={blog.id} className="rounded-xl overflow-hidden shadow-md bg-white hover:shadow-lg transition border" >
                        <img src={blog.banner} alt={blog.title} className="w-full h-[220px] object-cover rounded-t-xl" />
                        <div className="p-4">
                            <h3 className="text-lg font-semibold text-gray-900 leading-snug line-clamp-2">
                                {blog.title}
                            </h3>
                            <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                                {blog.excerpt}
                            </p>
                        </div>
                        <div className="px-4 pb-4">
                            <Link to={`/blogs/${blog.id}`}>
                                <SaffronButton className="h-8 text-xs shadow-md">
                                    Read full Blog
                                </SaffronButton>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default BlogsList;
