"use client";
import Image from "next/image";

export default function Page() {
  return (
    <main className="bg-gradient-to-b from-purple-100 to-white text-gray-800 min-h-screen scroll-smooth font-sans">
      
      {/* 🌸 Navbar */}
      <nav className="fixed top-0 w-full bg-purple-700 text-white py-4 shadow-lg z-50">
        <div className="container mx-auto flex justify-between items-center px-6">
          <h1 className="text-2xl font-bold tracking-wide text-yellow-300 drop-shadow-md">
            Perfume Paradise
          </h1>
          <ul className="flex space-x-6 text-lg font-medium">
            <li><a href="#home" className="hover:text-yellow-300 transition">Home</a></li>
            <li><a href="#about" className="hover:text-yellow-300 transition">About</a></li>
            <li><a href="#contact" className="hover:text-yellow-300 transition">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* 🌺 Home Section with Background Video */}
      <section
        id="home"
        className="relative min-h-screen flex flex-col justify-center items-center text-center overflow-hidden pt-24"
      >
        {/* 🎥 Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        >
          <source src="/perfume-bg.mp4" type="video/mp4" />
        </video>

        {/* 🌸 Overlay */}
        <div className="absolute inset-0 bg-purple-900/40"></div>

        {/* 🌟 Content */}
        <div className="relative z-10 text-white px-8">
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
            Welcome to Perfume Paradise
          </h1>
          <h2 className="text-2xl mb-6 text-yellow-300 font-semibold">
            by Samra Manak
          </h2>
          <p className="max-w-2xl text-lg mb-6 mx-auto">
            Discover luxurious fragrances crafted for elegance. Every scent tells a story — your story.
          </p>
          <Image
            src="/home.jpg"
            alt="Perfume Collection"
            width={600}
            height={400}
            className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500 border-4 border-purple-300 mx-auto"
          />
        </div>
      </section>

      {/* 💜 About Section */}
      <section
        id="about"
        className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-purple-50 to-white p-10"
      >
        <h2 className="text-4xl font-bold mb-4 text-purple-800">
          About Perfume Paradise
        </h2>
        <p className="max-w-3xl text-lg mb-6 text-gray-700">
          Perfume Paradise is where art meets aroma. Our perfumes are inspired by
          nature’s beauty, blended with elegance to suit every personality. From
          subtle florals to deep oud — find your essence here.
        </p>
        <Image
          src="/about.jpg"
          alt="Perfume Bottles"
          width={600}
          height={400}
          className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-500 border-4 border-yellow-300"
        />
      </section>

      {/* 🌷 Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-t from-purple-100 to-white p-10 text-center"
      >
        <h2 className="text-4xl font-bold mb-4 text-purple-800">Contact Us</h2>
        <p className="text-lg mb-6 text-gray-700">
          Have a fragrance in mind or want to order? Reach out — we deliver beauty in every bottle 💜
        </p>

        <Image
          src="/contact.jpg"
          alt="Contact Perfume"
          width={500}
          height={350}
          className="rounded-2xl shadow-lg mb-6 hover:scale-105 transition-transform duration-500 border-4 border-purple-300"
        />

        <form className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md border-2 border-purple-300">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border mb-4 p-3 rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border mb-4 p-3 rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border mb-4 p-3 rounded-lg h-28 focus:ring-2 focus:ring-purple-400 outline-none"
          ></textarea>
          <button className="bg-purple-700 text-white w-full py-3 rounded-lg hover:bg-purple-800 transition font-semibold">
            Send Message
          </button>
        </form>
      </section>

      {/* 🌸 Footer */}
      <footer className="bg-purple-800 text-yellow-200 text-center py-4 font-medium">
        © {new Date().getFullYear()} Perfume Paradise | Designed by Samra Manak 💜
      </footer>
    </main>
  );
}
