import cloudimg from "../assets/cloudimg.png";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <div className="grid md:grid-cols-2 gap-6 items-center px-4 py-6 mx-8 my-6 ">
      <div>
        <p className="text-sm text-teal-500 font-semibold mb-4">
          NEXT-GEN INFRASTRUCTURE
        </p>

        <h1 className="text-5xl font-bold leading-tight text-gray-900">
          We bring <span className="text-teal-500">Cloud</span>
          <br /> into your hands
        </h1>

        <p className="text-gray-500 mt-6 max-w-sm">
          Empowering global enterprises with cutting-edge AI integration and
          scalable cloud infrastructure designed for the next decade of digital
          evolution.
        </p>
      </div>

      <div>
        <img
          src={cloudimg}
          className=" w-100 h-350px object-cover rounded-3xl shadow-2xl px-4 "
        />
      </div>
      <div className="flex items-center gap-6">
        <button className="bg-teal-500 text-white px-5 py-2 rounded-full">
          Explore Platform
        </button>
        <div>
          <span className=" flex items-center p-6">
            see how it works <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Hero;
