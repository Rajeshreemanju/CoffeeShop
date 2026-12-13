const testimonials = [
  {
    id: 1,
    name: "Emily Johnson",
    role: "Coffee Lover",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "The coffee here is simply amazing! Rich flavour, friendly staff, and a wonderful atmosphere.",
    rating: "★★★★★",
  },
  {
    id: 2,
    name: "Michael Brown",
    role: "Food Blogger",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "One of the best cafés I've visited. Every cup is perfectly brewed and the desserts are fantastic.",
    rating: "★★★★★",
  },
  {
    id: 3,
    name: "Sophia Wilson",
    role: "Regular Customer",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    review:
      "A perfect place to relax and enjoy quality coffee. Highly recommended!",
    rating: "★★★★★",
  },
  {
    id: 4,
    name: "Daniel Lee",
    role: "Traveller",
    image: "https://randomuser.me/api/portraits/men/15.jpg",
    review:
      "Loved the ambience and freshly roasted coffee beans. Definitely coming back!",
    rating: "★★★★★",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 mb-12 text-center">

        <span className="text-amber-600 font-semibold uppercase tracking-widest">
          Testimonials
        </span>

        <h2 className="text-4xl md:text-5xl font-bold text-amber-950 mt-3">
          What Our Customers Say
        </h2>

        <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
          Thousands of coffee lovers enjoy our handcrafted beverages and warm
          hospitality every day.
        </p>

      </div>

      <div className="relative overflow-hidden">

        <div className="flex gap-8 animate-scroll whitespace-nowrap">

          {[...testimonials, ...testimonials].map((item, index) => (
            <div
              key={index}
              className="bg-amber-50 rounded-2xl shadow-lg p-8 min-w-[340px] max-w-[340px] whitespace-normal"
            >
              <div className="flex items-center gap-4 mb-5">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-xl text-amber-950">
                    {item.name}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {item.role}
                  </p>
                </div>

              </div>

              <div className="text-amber-500 text-xl mb-4">
                {item.rating}
              </div>

              <p className="text-gray-600 leading-7">
                "{item.review}"
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}