import blog1 from "../../../assets/blog1.png";

const BlogSpot = () => {
  return (
    <section className="my-10 px-4">
      <div className="flex justify-between items-center border-b pb-2 mb-4">
        <h2 className="text-xl font-bold">Blog Spot</h2>
        <span className="text-orange-500 text-sm font-semibold cursor-pointer">
          See all
        </span>
      </div>

      <div className="border rounded-xl overflow-hidden shadow-md">
        <img
          src={blog1}
          alt="Blog"
          className="w-full h-[220px] object-cover rounded-t-xl"
        />
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-900 leading-snug">
            Explore God in Hinduism: Is There One or Many?
          </h3>
          <p className="text-sm text-gray-700 mt-2">
            In Hinduism, the concept of God is both one and many, reflecting a
            rich tapestry of philosophical thought. At its core, Hinduism
            believes in one supreme, formless reality known as Brahman, which
            manifests in countless forms to help devotees connect with the
            divine.
          </p>
        </div>
        <div className="px-4 pb-4">
          <button className="w-full bg-orange-500 text-white py-2 rounded-full font-medium text-sm shadow-md hover:bg-orange-600">
            Read full Blog
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogSpot;
