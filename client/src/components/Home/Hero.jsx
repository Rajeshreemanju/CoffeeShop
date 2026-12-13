import heroImage from "../../assets/images/coffee-hero.png";
import Button from "../common/Button";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-amber-50 to-orange-100">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col-reverse lg:flex-row items-center gap-12">

        {/* Left Content */}
        <div className="flex-1">

          <span className="inline-block bg-amber-200 text-amber-900 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            ☕ Premium Coffee Since 1998
          </span>

          <h1 className="text-5xl lg:text-7xl font-extrabold text-amber-950 leading-tight">
            Freshly Brewed
            <br />
            Coffee For
            <span className="text-amber-600"> Every Mood</span>
          </h1>

          <p className="text-gray-700 text-lg mt-8 leading-8 max-w-xl">
            Enjoy handcrafted coffee made from the finest beans, paired with
            delicious pastries in a warm and relaxing atmosphere. Every sip is
            an unforgettable experience.
          </p>

          <div className="flex gap-5 mt-10 flex-wrap">

            <Button text="Order Now" onClick={() => alert("Order button clicked")}/>

            <Button
              text="Book a Table"
              className="bg-black hover:bg-gray-800" onClick={() => alert("Order button clicked")}
            />
            

          </div>

          {/* Statistics */}
          <div className="flex gap-10 mt-14 flex-wrap">

            <div>
              <h3 className="text-3xl font-bold text-amber-900">25+</h3>
              <p className="text-gray-600">Coffee Varieties</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-amber-900">15K+</h3>
              <p className="text-gray-600">Happy Customers</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-amber-900">20+</h3>
              <p className="text-gray-600">Years Experience</p>
            </div>

          </div>

        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">

          <img
            src={heroImage}
            alt="Coffee Cup"
            className="w-full max-w-lg drop-shadow-2xl"
          />

        </div>

      </div>
    </section>
  );
}