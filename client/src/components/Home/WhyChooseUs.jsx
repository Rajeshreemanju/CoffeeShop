import {
  FaCoffee,
  FaLeaf,
  FaAward,
  FaSmile,
} from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: <FaCoffee className="text-4xl text-amber-600" />,
    title: "Premium Coffee",
    description:
      "We source the finest coffee beans from renowned plantations to deliver rich aroma and exceptional flavour.",
  },
  {
    id: 2,
    icon: <FaLeaf className="text-4xl text-amber-600" />,
    title: "Fresh Ingredients",
    description:
      "Every cup is prepared using freshly roasted beans and high-quality natural ingredients.",
  },
  {
    id: 3,
    icon: <FaAward className="text-4xl text-amber-600" />,
    title: "Expert Baristas",
    description:
      "Our experienced baristas craft every drink with precision, passion, and creativity.",
  },
  {
    id: 4,
    icon: <FaSmile className="text-4xl text-amber-600" />,
    title: "Cozy Atmosphere",
    description:
      "Relax in our warm and welcoming café, perfect for work, meetings, or spending time with friends.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-5">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-amber-600 font-semibold uppercase tracking-widest">
            Why Choose Us
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-amber-950 mt-3">
            More Than Just Coffee
          </h2>

          <p className="text-gray-600 mt-5 leading-8">
            Every cup tells a story of quality, passion, and craftsmanship.
            From premium beans to exceptional service, we create memorable
            coffee experiences every day.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="flex flex-wrap justify-center gap-8">

          {features.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 p-8 text-center flex-1 min-w-[260px] max-w-[320px]"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-amber-100 flex items-center justify-center mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-amber-950 mb-4">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;