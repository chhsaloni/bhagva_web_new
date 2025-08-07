// components/Blog/BlogSpot.tsx
import blogPosts from '../../../data/blogPosts.json';

const BlogSpot = () => (
    <section className="my-10">
        <h2 className="text-lg font-bold mb-2">Blog Spot</h2>
        {blogPosts.map(post => (
            <div key={post.id} className="border rounded-md overflow-hidden mb-4">
                <img src={post.image} className="w-full object-cover" />
                <div className="p-3">
                    <h3 className="font-bold text-sm">{post.title}</h3>
                    <p className="text-xs text-gray-600">{post.description}</p>
                </div>
            </div>
        ))}
    </section>
);

export default BlogSpot;
