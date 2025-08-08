import P1 from "../../../assets/p1.png";
import P2 from "../../../assets/p2.jpg";
import P3 from "../../../assets/p3.jpg";
import P4 from "../../../assets/p4.jpg";
import P5 from "../../../assets/p5.jpg";
import { SaffronButton } from "src/components/common/Button";
import { Link } from "react-router-dom";

const PurohitSection = () => {
  return (
    <section className="my-12 px-4 ">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl text-gray-900">
          Sanatan Purohits You Can Trust
        </h2>
        <Link
          to="#"
          className="text-primary font-medium text-sm hover:underline"
        >
          See all
        </Link>
      </div>

      <p className="text-sm text-secondary mt-2 max-w-xl">
        From sacred rituals to life’s spiritual milestones, our Vedic scholars
        offer authentic ceremonies and heartfelt guidance across India and
        beyond. Whether streaming live from divine temples or conducting the
        ritual from the comfort of your home, our learned Vedic pandits stand by
        to assist you in your spiritual journey.
      </p>
      <div className="mt-6 flex flex-row gap-4 flex-wrap md:flex-nowrap">
        <div className="flex flex-col justify-between">
          <div className="flex flex-row gap-4 flex-wrap md:flex-nowrap">
            <img
              src={P3}
              alt="Purohit 1"
              className="rounded-xl object-cover w-28 h-48"
            />
            <img
              src={P2}
              alt="Purohit 2"
              className="rounded-xl object-cover w-40 h-60"
            />
          </div>
          <SaffronButton className=" w-64 h-10">
            Schedule My Pooja
          </SaffronButton>
        </div>
        <img
          src={P1}
          alt="Purohit 3"
          className="rounded-xl object-cover w-40 h-80"
        />
        <div className="flex flex-col gap-4">
          <img
            src={P5}
            alt="Purohit 5"
            className="rounded-xl object-cover w-60 h-28"
          />
          <img
            src={P4}
            alt="Purohit 4"
            className="rounded-xl object-cover w640 h-48"
          />
        </div>
      </div>
    </section>
  );
};

export default PurohitSection;
