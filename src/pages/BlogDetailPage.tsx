import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Copy, Share2, MessageCircle } from "lucide-react";
import { blogs } from "src/data/blog";

interface Blog {
    id: number;
    title: string;
    banner: string;
    content: string;
    author?: string;
    authorImage?: string;
    date?: string;
    readTime?: string;
}

const BlogDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>(); // blog/:id route param
    const [blog, setBlog] = useState<Blog | null>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const fetchBlog = () => {
            try {
                const blogId = Number(id);
                const foundBlog = blogs.find((b) => b.id === blogId) || null;
                setBlog(foundBlog);
            } catch (error) {
                console.error("Error fetching blog:", error);
            }
        };
        fetchBlog();
    }, [id]);

    const blogUrl = window.location.href;

    const handleCopy = () => {
        navigator.clipboard.writeText(blogUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleWhatsAppShare = () => {
        window.open(`https://wa.me/?text=${encodeURIComponent(blogUrl)}`, "_blank");
    };

    const handleNativeShare = async () => {
        if (navigator.share) {
            await navigator.share({
                title: blog?.title,
                text: "Check out this blog!",
                url: blogUrl,
            });
        } else {
            handleCopy();
        }
    };

    if (!blog) return <div className="text-center p-10">Loading...</div>;

    return (
        <div className="max-w-3xl mx-auto p-6 space-y-6">
            {/* Blog Title */}
            <h1 className="text-4xl font-bold text-gray-900">{blog.title}</h1>

            {/* Meta: Author + Date + Read Time */}
            <div className="flex items-center justify-between text-sm text-gray-600 border-b pb-3">
                <div className="flex items-center gap-3">
                    {blog.authorImage && (
                        <img
                            src={blog.authorImage}
                            alt={blog.author}
                            className="w-10 h-10 rounded-full"
                        />
                    )}
                    <div>
                        <p className="font-medium">{blog.author}</p>
                        <p>
                            {blog.date} • {blog.readTime}
                        </p>
                    </div>
                </div>

                {/* Share Buttons */}
                <div className="flex gap-2">
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-1 px-3 py-1.5 text-sm border rounded-lg hover:bg-gray-100"
                    >
                        <Copy className="w-4 h-4" />
                        {copied ? "Copied!" : "Copy"}
                    </button>

                    <button
                        onClick={handleWhatsAppShare}
                        className="flex items-center gap-1 px-3 py-1.5 text-sm border rounded-lg hover:bg-gray-100"
                    >
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp
                    </button>

                    <button
                        onClick={handleNativeShare}
                        className="flex items-center gap-1 px-3 py-1.5 text-sm border rounded-lg hover:bg-gray-100"
                    >
                        <Share2 className="w-4 h-4" />
                        Share
                    </button>
                </div>
            </div>

            {/* Blog Image */}
            {blog.banner && (
                <img
                    src={blog.banner}
                    alt={blog.title}
                    className="w-full rounded-2xl shadow-md"
                />
            )}

            {/* Blog Content */}
            <div
                className="prose prose-lg max-w-none text-gray-700"
                dangerouslySetInnerHTML={{ __html: blog.content }}
            />
        </div>
    );
};

export default BlogDetail;
