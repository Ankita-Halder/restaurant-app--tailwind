import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [liked, setLiked] = useState([]);

  const foodImages = [
    {
      src: "/Images/friedrice.png",
      alt: "Fried Rice",
    },
    {
      src: "/Images/Hilsha.png",
      alt: "Hilsha Fish",
    },
    {
      src: "/Images/Mutton.png",
      alt: "Mutton Curry",
    },
  ];

  const foodItems = [
    {
      name: "Biryani",
      price: "₹450",
      img: "/Images/Biryani.png",
    },
    {
      name: "Sondesh",
      price: "₹100",
      img: "/Images/sondesh.png",
    },
    {
      name: "Thali",
      price: "₹380",
      img: "/Images/Thali.png",
    },
    {
      name: "Butter Naan Paneer Masala",
      price: "₹250",
      img: "/Images/Paneer.png",
    },

    {
      name: "Luchi Mangsho",
      price: "₹150",
      img: "/Images/Luchi mangsho.png",
    },
    {
      name: "Fish",
      price: "₹200",
      img: "/Images/Fish.png",
    },
    {
      name: "Egg Roll",
      price: "₹120",
      img: "/Images/Eggroll.png",
    },
    {
      name: "Basanti Pulao",
      price: "₹280",
      img: "/Images/Basanti pulao.png",
    },

    {
      name: "Aloo Posto",
      price: "₹110",
      img: "/Images/Aloo Posto.png",
    },
    {
      name: "Chingri Malai Curry",
      price: "₹300",
      img: "/Images/chingri.png",
    },
    {
      name: "Mutton",
      price: "₹480",
      img: "/Images/Mutton.png",
    },
    {
      name: "Nolen Gurer Rosogolla",
      price: "₹50",
      img: "/Images/Nolen Gur rosogolla.png",
    },

    {
      name: "Echor Chingri",
      price: "₹150",
      img: "/Images/Echor chingri.png",
    },
    {
      name: "Payesh",
      price: "₹100",
      img: "/Images/Payesh.png",
    },
    {
      name: "Paturi",
      price: "₹260",
      img: "/Images/Paturi.png",
    },
    {
      name: "Khichuri",
      price: "₹180",
      img: "/Images/Khichuri.png",
    },

    {
      name: "Aloo Potol Torkari",
      price: "₹150",
      img: "/Images/Aloo potol Torkari.png",
    },
    {
      name: "Chicken Maharani",
      price: "₹100",
      img: "/Images/Chicken Maharani.png",
    },
    {
      name: "Fried Rice and Chilli Chicken",
      price: "₹260",
      img: "/Images/Fried Rice and Chilli Chicken.png",
    },
    {
      name: "Doi Katla",
      price: "₹180",
      img: "/Images/Doi Katla.png",
    },
  ];

  // Wishlist function
  const toggleLike = (index) => {
    setLiked((prev) => {
      if (prev.includes(index)) {
        return prev.filter((item) => item !== index);
      }

      return [...prev, index];
    });
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-yellow-50">

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <nav className="sticky top-0 z-50 w-full bg-gradient-to-r from-red-500 to-orange-400 shadow-md">

        <div className="mx-auto flex min-h-[70px] w-full items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

          {/* Logo */}
          <div className="text-2xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Bangaliana
          </div>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-5 md:flex lg:gap-8">

            <a
              href="#home"
              className="text-base font-bold text-white transition hover:text-yellow-200 lg:text-xl"
            >
              Home
            </a>

            <a
              href="#food"
              className="text-base font-bold text-white transition hover:text-yellow-200 lg:text-xl"
            >
              Order
            </a>

            <a
              href="#contact"
              className="text-base font-bold text-white transition hover:text-yellow-200 lg:text-xl"
            >
              Contact
            </a>

          </div>

          {/* Login / Signup */}
          <div className="hidden items-center gap-2 md:flex lg:gap-4">

            <button
              type="button"
              className="rounded-lg bg-red-600 px-3 py-2 text-sm font-bold text-white transition hover:bg-red-700 lg:px-5 lg:py-3 lg:text-base"
            >
              Login
            </button>

            <button
              type="button"
              className="rounded-lg bg-red-600 px-3 py-2 text-sm font-bold text-white transition hover:bg-red-700 lg:px-5 lg:py-3 lg:text-base"
            >
              Signup
            </button>

          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-3xl font-bold text-white focus:outline-none md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? "✖" : "☰"}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="border-t border-white/20 bg-white px-4 py-4 shadow-md md:hidden">

            <div className="flex flex-col gap-3">

              <a
                href="#home"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 font-semibold text-gray-700 transition hover:bg-red-50 hover:text-red-500"
              >
                Home
              </a>

              <a
                href="#food"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 font-semibold text-gray-700 transition hover:bg-red-50 hover:text-red-500"
              >
                Order
              </a>

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 font-semibold text-gray-700 transition hover:bg-red-50 hover:text-red-500"
              >
                Contact
              </a>

              <div className="my-1 border-t border-gray-200"></div>

              <button
                type="button"
                className="w-full rounded-lg bg-red-500 px-4 py-2 text-left font-semibold text-white hover:bg-red-600"
              >
                Login
              </button>

              <button
                type="button"
                className="w-full rounded-lg bg-red-500 px-4 py-2 text-left font-semibold text-white hover:bg-red-600"
              >
                Signup
              </button>

            </div>

          </div>
        )}

      </nav>


      {/* =====================================================
          FOOD SLIDERS
      ===================================================== */}

      <section
        id="home"
        className="mx-auto mt-5 w-full px-3 sm:px-5 lg:px-8 xl:px-10 2xl:px-12"
      >

        <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-7 xl:gap-8">

          {/* First Slider */}
          <div className="w-full overflow-hidden rounded-xl shadow-lg">

            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 4000 }}
              loop
              className="w-full"
            >

              {foodImages.map((food, index) => (
                <SwiperSlide key={index}>

                  <img
                    src={food.src}
                    alt={food.alt}
                    className="
                      h-56
                      w-full
                      object-cover

                      sm:h-64
                      md:h-80

                      lg:h-[600px]
                      xl:h-[650px]
                      2xl:h-[700px]
                    "
                  />

                </SwiperSlide>
              ))}

            </Swiper>

          </div>


          {/* Second Slider - Desktop */}
          <div className="hidden w-full overflow-hidden rounded-xl shadow-lg lg:block">

            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 4000 }}
              loop
              className="w-full"
            >

              <SwiperSlide>
                <img
                  src="/Images/Luchi.png"
                  alt="Luchi"
                  className="
                    h-[600px]
                    w-full
                    object-cover

                    xl:h-[650px]
                    2xl:h-[700px]
                  "
                />
              </SwiperSlide>

              <SwiperSlide>
                <img
                  src="/Images/chingri.png"
                  alt="Chingri"
                  className="
                    h-[600px]
                    w-full
                    object-cover

                    xl:h-[650px]
                    2xl:h-[700px]
                  "
                />
              </SwiperSlide>

              <SwiperSlide>
                <img
                  src="/Images/Paturi.png"
                  alt="Paturi"
                  className="
                    h-[600px]
                    w-full
                    object-cover

                    xl:h-[650px]
                    2xl:h-[700px]
                  "
                />
              </SwiperSlide>

            </Swiper>

          </div>

        </div>

      </section>


      {/* =====================================================
          TITLE
      ===================================================== */}

      <section
        className="
          mx-auto
          mt-8
          w-full
          px-3

          sm:px-5
          lg:px-8
          xl:px-10
          2xl:px-12
        "
      >

        <div className="flex items-center justify-center gap-2 sm:gap-4">

          <div className="flex-grow border-t-2 border-red-600"></div>

          <h2
            className="
              whitespace-nowrap
              text-xl
              font-bold
              text-red-600

              sm:text-2xl
              md:text-3xl
              lg:text-4xl
              xl:text-5xl
            "
          >
            Pet Pujo Reloaded
          </h2>

          <div className="flex-grow border-t-2 border-red-600"></div>

        </div>

      </section>


      {/* =====================================================
          FOOD CARDS
      ===================================================== */}

      <section
        id="food"
        className="
          mx-auto
          w-full
          px-3
          py-6

          sm:px-5
          sm:py-8

          lg:px-8
          lg:py-10

          xl:px-10
          xl:py-12

          2xl:px-12
          2xl:py-14
        "
      >

        <div
          className="
            grid
            grid-cols-1
            gap-5

            sm:grid-cols-2

            lg:grid-cols-4
            lg:gap-7

            xl:gap-8
          "
        >

          {foodItems.map((dish, index) => (

            <div
              key={index}
              className="
                flex
                w-full
                flex-col
                rounded-xl
                bg-white
                p-3
                shadow-lg

                transition
                duration-300

                hover:-translate-y-1
                hover:shadow-xl

                sm:p-4

                lg:p-5

                xl:p-6
              "
            >

              {/* Food Image */}
              <div className="relative w-full overflow-hidden rounded-lg">

                <img
                  src={dish.img}
                  alt={dish.name}
                  className="
                    h-48
                    w-full
                    object-cover

                    transition
                    duration-300

                    hover:scale-105

                    sm:h-52
                    md:h-56

                    lg:h-64
                    xl:h-72
                    2xl:h-80
                  "
                />


                {/* Wishlist */}
                <button
                  type="button"
                  onClick={() => toggleLike(index)}
                  className="
                    absolute
                    right-2
                    top-2

                    flex
                    h-10
                    w-10
                    items-center
                    justify-center

                    rounded-full
                    bg-white/90
                    shadow-md

                    transition
                    hover:scale-110

                    lg:h-11
                    lg:w-11

                    xl:h-12
                    xl:w-12
                  "
                  aria-label="Add to wishlist"
                >

                  <span
                    className={`
                      text-2xl
                      transition

                      lg:text-3xl
                      xl:text-4xl

                      ${
                        liked.includes(index)
                          ? "text-red-500"
                          : "text-gray-400"
                      }
                    `}
                  >
                    ♥
                  </span>

                </button>

              </div>


              {/* Food Details */}
              <div className="flex flex-1 flex-col">

                <h3
                  className="
                    mt-3
                    min-h-[50px]
                    text-lg
                    font-bold
                    text-gray-800

                    sm:text-xl

                    lg:text-2xl

                    xl:text-2xl

                    2xl:text-3xl
                  "
                >
                  {dish.name}
                </h3>


                {/* Price */}
                <p
                  className="
                    mt-1
                    text-xl
                    font-semibold
                    text-gray-800

                    sm:text-2xl

                    lg:text-2xl

                    xl:text-3xl
                  "
                >
                  {dish.price}
                </p>


                {/* Add Button */}
                <button
                  type="button"
                  className="
                    mt-3
                    w-full
                    rounded-lg
                    bg-red-500

                    px-4
                    py-2.5

                    text-base
                    font-bold
                    text-white

                    transition
                    hover:bg-red-600
                    active:scale-95

                    sm:text-lg

                    lg:px-5
                    lg:py-3
                    lg:text-xl

                    xl:px-6
                    xl:py-4
                    xl:text-2xl
                  "
                >
                  + Add
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer
        id="contact"
        className="
          mt-8
          bg-red-700
          px-4
          py-5
          text-white

          sm:px-6

          lg:mt-12
          lg:px-8
          lg:py-7

          xl:px-10
          xl:py-8
        "
      >

        <div
          className="
            mx-auto
            flex
            w-full
            flex-col
            items-center
            justify-between
            gap-3
            text-center

            sm:flex-row
            sm:text-left
          "
        >

          <p className="text-sm font-semibold sm:text-base lg:text-lg">
            © 2024 Pet Pujo Reloaded
          </p>

          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-6">

            <a
              href="#"
              className="
                text-sm
                font-semibold
                transition
                hover:text-yellow-200

                sm:text-base
                lg:text-lg
              "
            >
              Privacy Policy
            </a>

            <a
              href="#home"
              className="
                text-sm
                font-semibold
                transition
                hover:text-yellow-200

                sm:text-base
                lg:text-lg
              "
            >
              Back to top ↑
            </a>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default App;