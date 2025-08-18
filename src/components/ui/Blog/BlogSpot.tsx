import { SaffronButton } from "src/components/common/Button";
import { Link } from "react-router-dom";
import blog1 from "../../../assets/blog1.png";
const BlogSpot = () => {
  return (
    <section className="my-10 px-4">
      <div className="flex justify-between items-center  pb-2 ">
        <h2 className="text-sm ">Blog Spot</h2>
        <span className="text-primary text-sm  cursor-pointer">
          <Link to="/blogs">See All</Link>
        </span>
      </div>
      <hr className="border-t border-orange-200 mb-4 " />

      <div className="rounded-xl overflow-hidden ">
        <img src={blog1} alt="Blog" className="w-full h-[220px] object-cover rounded-xl" />
        <div className="p-4">
          <h3 className="text-lg  text-gray-900 leading-snug">
            Explore God in Hinduism: Is There One or Many?
          </h3>
          <p className="text-sm text-secondary mt-2">
            In Hinduism, the concept of God is both one and many, reflecting a
            rich tapestry of philosophical thought. At its core, Hinduism
            believes in one supreme, formless reality known as Brahman, which
            manifests in countless forms to help devotees connect with the
            divine.
          </p>
        </div>
        <div className="px-4 pb-4">
          <SaffronButton className="h-8 text-xs shadow-md ">
            Read full Blog
          </SaffronButton>
        </div>
      </div>
    </section>
  );
};

export default BlogSpot;
