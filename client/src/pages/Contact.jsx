import Footer from "../components/layouts/Footer";
import Header from "../components/layouts/Header";


export default function Contact() {
  return (
    <>
      <Header />

      <main>

        {/* ================= HERO ================= */}
        <section className="bg-amber-50 px-6 py-16">
          <div className="mx-auto max-w-7xl text-center">

            <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
              Contact Us
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Have a question about our coffee, products, or orders?
              We'd love to hear from you. Get in touch with our team.
            </p>

          </div>
        </section>


        {/* ================= CONTACT SECTION ================= */}
        <section className="px-6 py-16">

          <div className="mx-auto max-w-7xl">

            <div className="flex flex-col gap-10 lg:flex-row">

              {/* ================= LEFT - FORM ================= */}
              <div className="w-full lg:w-7/12">

                <div className="rounded-2xl border bg-white p-6 shadow-sm md:p-8">

                  <h2 className="text-2xl font-bold text-gray-900">
                    Get In Touch
                  </h2>

                  <p className="mt-2 text-gray-500">
                    Fill out the form below and we'll get back to you
                    as soon as possible.
                  </p>


                  <form className="mt-8">

                    {/* NAME + EMAIL */}
                    <div className="flex flex-col gap-6 md:flex-row">

                      <div className="w-full">
                        <label
                          htmlFor="name"
                          className="mb-2 block font-medium text-gray-700"
                        >
                          Name
                        </label>

                        <input
                          type="text"
                          id="name"
                          name="name"
                          placeholder="Enter your name"
                          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
                        />
                      </div>


                      <div className="w-full">
                        <label
                          htmlFor="email"
                          className="mb-2 block font-medium text-gray-700"
                        >
                          Email
                        </label>

                        <input
                          type="email"
                          id="email"
                          name="email"
                          placeholder="Enter your email"
                          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
                        />
                      </div>

                    </div>


                    {/* PHONE */}
                    <div className="mt-6">

                      <label
                        htmlFor="phone"
                        className="mb-2 block font-medium text-gray-700"
                      >
                        Phone Number
                      </label>

                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="Enter your phone number"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
                      />

                    </div>


                    {/* SUBJECT */}
                    <div className="mt-6">

                      <label
                        htmlFor="subject"
                        className="mb-2 block font-medium text-gray-700"
                      >
                        Subject
                      </label>

                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        placeholder="Enter subject"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
                      />

                    </div>


                    {/* MESSAGE */}
                    <div className="mt-6">

                      <label
                        htmlFor="message"
                        className="mb-2 block font-medium text-gray-700"
                      >
                        Message
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        placeholder="Write your message..."
                        className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
                      ></textarea>

                    </div>


                    {/* SUBMIT */}
                    <button
                      type="submit"
                      className="mt-6 rounded-lg bg-amber-700 px-8 py-3 font-semibold text-white transition hover:bg-amber-800"
                    >
                      Send Message
                    </button>

                  </form>

                </div>

              </div>


              {/* ================= RIGHT - CONTACT INFO ================= */}
              <div className="w-full lg:w-5/12">

                <div className="rounded-2xl bg-amber-50 p-6 md:p-8">

                  <h2 className="text-2xl font-bold text-gray-900">
                    Contact Information
                  </h2>

                  <p className="mt-3 text-gray-600">
                    Visit us or reach out to us through any of the
                    following channels.
                  </p>


                  {/* ADDRESS */}
                  <div className="mt-8">

                    <h3 className="font-semibold text-gray-900">
                      Address
                    </h3>

                    <p className="mt-2 text-gray-600">
                      123 Coffee Street,
                      <br />
                      Bangalore, Karnataka,
                      <br />
                      India - 560001
                    </p>

                  </div>


                  {/* PHONE */}
                  <div className="mt-6">

                    <h3 className="font-semibold text-gray-900">
                      Phone
                    </h3>

                    <p className="mt-2 text-gray-600">
                      +91 98765 43210
                    </p>

                  </div>


                  {/* EMAIL */}
                  <div className="mt-6">

                    <h3 className="font-semibold text-gray-900">
                      Email
                    </h3>

                    <p className="mt-2 text-gray-600">
                      hello@aromabrew.com
                    </p>

                  </div>


                  {/* BUSINESS HOURS */}
                  <div className="mt-6">

                    <h3 className="font-semibold text-gray-900">
                      Opening Hours
                    </h3>

                    <p className="mt-2 text-gray-600">
                      Monday - Saturday: 9:00 AM - 8:00 PM
                      <br />
                      Sunday: 10:00 AM - 6:00 PM
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>

      
      </main>

      <Footer />
    </>
  );
}