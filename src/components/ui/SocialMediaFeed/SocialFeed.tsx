// components/SocialMediaFeed/SocialFeed.tsx
import socialPosts from '../../../data/socialPosts.json';

const SocialFeed = () => (
    <section className="my-10">
        <h2 className="text-xl font-extrabold text-black mb-2 pb-2 border-b-primary">Social Media Feed</h2>
        <div className="flex flex-col gap-4">
            {socialPosts.map(post => (
                <div key={post.id} className="border p-2 rounded">
                    <img src={post.image} alt="" className="rounded-md" />
                    <p className="text-xs mt-2">{post.caption}</p>
                </div>
            ))}
        </div>
    </section>
);

export default SocialFeed;
