import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [liked, setLiked] = useState(false);

  const foodImages = [
    { src: "/Images/friedrice.png", alt: "Fried Rice" },
    { src: "/Images/Hilsha.png", alt: "Hilsha Fish" },
    { src: "/Images/Mutton.png", alt: "Mutton Curry" },
  ];

  return (
    <div className="min-h-screen bg-yellow-50">
      {/* Navbar */}
      <nav className="bg-gradient-to-r from-red-500 to-orange-400 shadow-md sticky top-0 z-50 w-full">
        <div className="w-full px-4 py-8 flex items-center">
          {/* Logo */}
          <div className="text-5xl font-bold text-white mr-8">
            Bangaliana
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-10">
            <a href="#" className="text-white text-2xl font-bold">Home</a>
            <a href="#" className="text-white text-2xl font-bold">Oder</a>
            <a href="#" className="text-white text-2xl font-bold">Contact</a>
          </div>

          {/* Login & Signup (Right Corner) */}
          <div className="hidden md:flex space-x-6  ml-auto">
            <button className="bg-red-500 text-white px-5 py-3 rounded-lg hover:bg-red-600 font-bold">
              Login
            </button>
            <button className="bg-red-500 text-white px-5 py-3 rounded-lg hover:bg-red-600 font-bold">
              Signup
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none ml-auto"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "☰" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-white shadow-md">
          <a href="#" className="block text-gray-700 hover:text-red-500">Login</a>
          <a href="#" className="block text-gray-700 hover:text-red-500">Signup</a>
          <a href="#" className="block text-gray-700 hover:text-red-500">Home</a>
          <a href="#" className="block text-gray-700 hover:text-red-500">Oder</a>
          <a href="#" className="block text-gray-700 hover:text-red-500">Contact</a>
        </div>
      )}

      {/* Food Slider */}
      
<div className="flex justify-center lg:grid lg:grid-cols-2 gap-6 w-full max-w-8xl mx-auto mt-6">
  {/* First Slider (always visible, centered on small/medium) */}
  <div className="rounded-xl shadow-lg overflow-hidden w-full  lg:max-w-full max-w-md">
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 4000 }}
      loop
    >
      <SwiperSlide>
        <img src="/Images/friedrice.png" alt="Fried Rice" className="w-full h-56 sm:h-64 md:h-72  lg:h-[600px] object-cover rounded-xl" />
      </SwiperSlide>
      <SwiperSlide>
        <img src="/Images/Mutton.png" alt="Mutton Curry" className="w-full h-56 sm:h-64 md:h-72 lg:h-[600px] object-cover rounded-xl" />
      </SwiperSlide>
      <SwiperSlide>
        <img src="/Images/Hilsha.png" alt="Hilsha Fish" className="w-full h-56 sm:h-64 md:h-72  lg:h-[600px] object-cover rounded-xl" />
      </SwiperSlide>
    </Swiper>
  </div>

  {/* Second Slider (hidden on small/medium, visible on lg+) */}
  <div className="hidden lg:block rounded-xl shadow-lg overflow-hidden">
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 4000 }}
      loop
    >
      <SwiperSlide>
        <img src="/Images/Luchi.png" alt="Luchi" className="w-full h-56 sm:h-64 md:h-72 lg:h-[600px] object-cover rounded-xl" />
      </SwiperSlide>
      <SwiperSlide>
        <img src="/Images/chingri.png" alt="Chingri" className="w-full h-56 sm:h-64 md:h-72 lg:h-[600px] object-cover rounded-xl" />
      </SwiperSlide>
      <SwiperSlide>
        <img src="/Images/Paturi.png" alt="Paturi" className="w-full h-56 sm:h-64 md:h-72 lg:h-[600px] object-cover rounded-xl" />
      </SwiperSlide>
    </Swiper>
  </div>
</div>

<section className="mt-10 text-center">
  <div className="flex items-center justify-center">
    <div className="flex-grow border-t-2 border-red-600"></div>
    <h2 className="text-3xl font-bold text-red-600 mx-4">
      Pet Pujo Reloaded
    </h2>
    <div className="flex-grow border-t-2 border-red-600"></div>
  </div>
</section>



 <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-6 py-8">

  {[
    { name: "Biryani", price: "₹450", img: "/Images/Biryani.png" },
    { name: "Sondesh", price: "₹100", img: "/Images/sondesh.png" },
    { name: "Thali", price: "₹380", img: "/Images/Thali.png" },
    { name: "Butter Naan Paneer Masala", price: "₹250", img: "/Images/Paneer.png" },
  ].map((dish, i) => (
    <div
      key={i}
      className="bg-white rounded-xl shadow-lg p-4"
    >
      <button className="relative top-3 right-3">
        <img 
          src="/Images/wishlistlogo.png"   // <-- make sure this matches your actual file name
          alt="Wishlist"
          className="w-15 h-15 hover:scale-110 transition-transform"
        />
      </button>
      <img
        src={dish.img}
        alt={dish.name}
        className="w-full w- h-100 px-4 py-8 flex items-center object-cover rounded-lg"
      />
      <h3 className="text-3xl font-bold mt-3">{dish.name}</h3>
      <p className=" text-3xl text-black-600 mt-3">{dish.price}</p>
      <button className=" text-3xl bg-red-500 text-white px-6 py-4 rounded-lg mt-3 hover:bg-red-600 font-bold">
        + Add
      </button>
    </div>
  ))}
</div>


<div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-6 py-8">
  {[
    { name: "Luchi Mangsho", price: "₹150", img: "/Images/Luchi mangsho.png" },
    { name: "Fish", price: "₹200", img: "/Images/Fish.png" },
    { name: "Egg Roll", price: "₹120", img: "/Images/Eggroll.png" },
    { name: "Basanti Pulao", price: "₹280", img: "/Images/Basanti pulao.png" },
    
  ].map((dish, i) => (
    <div
      key={i}
      className="bg-white rounded-xl shadow-lg p-4"
    >

      <button className="relative top-3 right-3">
        <img 
          src="/Images/wishlistlogo.png"   // <-- make sure this matches your actual file name
          alt="Wishlist"
          className="w-15 h-15 hover:scale-110 transition-transform"
        />
      </button>
      <img
        src={dish.img}
        alt={dish.name}
        className="w-full w- h-100 px-4 py-8 flex items-center object-cover rounded-lg"
      />
      <h3 className="text-3xl font-bold mt-3">{dish.name}</h3>
      <p className=" text-3xl text-black-600 mt-3">{dish.price}</p>
      <button className=" text-3xl bg-red-500 text-white px-6 py-4 rounded-lg mt-3 hover:bg-red-600 font-bold">
        + Add
      </button>
    </div>
  ))}
</div>


<div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-6 py-8">
  {[
    { name: "Aloo Posto", price: "₹110", img: "/Images/Aloo Posto.png" },
    { name: "Chingri Malai curry", price: "₹300", img: "/Images/chingri.png" },
    { name: "Mutton", price: "₹480", img: "/Images/Mutton.png" },
    { name: "Nolen Gurer Rosogolla", price: "₹50", img: "/Images/Nolen Gur rosogolla.png" },
    
  ].map((dish, i) => (
    <div
      key={i}
      className="bg-white rounded-xl shadow-lg p-4"
    >

      <button className="relative top-3 right-3">
        <img 
          src="/Images/wishlistlogo.png"   // <-- make sure this matches your actual file name
          alt="Wishlist"
          className="w-15 h-15 hover:scale-110 transition-transform"
        />
      </button>
      <img
        src={dish.img}
        alt={dish.name}
        className="w-full w- h-100 px-4 py-8 flex items-center object-cover rounded-lg"
      />
      <h3 className="text-3xl font-bold mt-3">{dish.name}</h3>
      <p className=" text-3xl text-black-600 mt-3">{dish.price}</p>
      <button className=" text-3xl bg-red-500 text-white px-6 py-4 rounded-lg mt-3 hover:bg-red-600 font-bold">
        + Add
      </button>
    </div>
  ))}
</div>


<div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-6 py-8">
  {[
    { name: "Echor Chingri", price: "₹150", img: "/Images/Echor chingri.png" },
    { name: "Payesh", price: "₹100", img: "/Images/Payesh.png" },
    { name: "Paturi", price: "₹260", img: "/Images/Paturi.png" },
    { name: "Khichuri", price: "₹180", img: "/Images/Khichuri.png" },
    
  ].map((dish, i) => (
    <div
      key={i}
      className="bg-white rounded-xl shadow-lg p-4"
    >

      <button className="relative top-3 right-3">
        <img 
          src="/Images/wishlistlogo.png"   // <-- make sure this matches your actual file name
          alt="Wishlist"
          className="w-15 h-15 hover:scale-110 transition-transform"
        />
      </button>
      <img
        src={dish.img}
        alt={dish.name}
        className="w-full w- h-100 px-4 py-8 flex items-center object-cover rounded-lg"
      />
      <h3 className="text-3xl font-bold mt-3">{dish.name}</h3>
      <p className=" text-3xl text-black-600 mt-3">{dish.price}</p>
      <button className=" text-3xl bg-red-500 text-white px-6 py-4 rounded-lg mt-3 hover:bg-red-600 font-bold">
        + Add
      </button>
    </div>
  ))}
</div>



<div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-6 py-8">
  {[
    { name: "Aloo Potol Torkari", price: "₹150", img: "/Images/Aloo potol Torkari.png" },
    { name: "Chicken Maharani", price: "₹100", img: "/Images/Chicken Maharani.png" },
    { name: "Fried Rice and Chilli Chicken", price: "₹260", img: "/Images/Fried Rice and Chilli Chicken.png" },
    { name: "Doi Katla", price: "₹180", img: "/Images/Doi Katla.png" },
    
  ].map((dish, i) => (
    <div
      key={i}
      className="bg-white rounded-xl shadow-lg p-4"
    >

      <button onClick={() => setLiked(!liked)}
      className="relative top-3 right-3">
        <img 
          src="/Images/wishlistlogo.png"   // <-- make sure this matches your actual file name
          alt="Wishlist"
          className="w-15 h-15 hover:scale-110 transition-transform"
        />
      </button>
      <img
        src={dish.img}
        alt={dish.name}
        className="w-full w- h-100 px-4 py-8 flex items-center object-cover rounded-lg"
      />
      <h3 className="text-3xl font-bold mt-3">{dish.name}</h3>
      <p className=" text-3xl text-black-600 mt-3">{dish.price}</p>
      <button className=" text-3xl bg-red-500 text-white px-6 py-4 rounded-lg mt-3 hover:bg-red-600 font-bold ">
        + Add
      </button>
    </div>
  ))}
</div>


<footer className="bg-red-700 text-white h-20 py-4 px-6 flex items-center">
    <div class="flex space-x-6 text-lg font-semibold mx-auto">
    <p>© 2024 Pet Pujo Reloaded</p>
    <a class="hover:text-yellow-200">Privacy Policy</a>
    </div>
    <div class="ml-auto">
    <a href="#top" class="hover:text-yellow-200 text-lg font-semibold flex ">Back to top</a>
  </div>
</footer>




</div>
  );
}

export default App