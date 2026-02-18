import React, { useState, useEffect, useRef } from "react";
import { TfiWorld } from "react-icons/tfi";
import { BsCurrencyDollar } from "react-icons/bs";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import Login from "../../pages/login/Login";
import useAuthStore from "../../stores";
import Avatar from "../../assets/icons/avatar.jpg";
import { toast } from "react-toastify";
import { Axios } from "../../config";
import requests from "../../libs/request";
import { FiChevronRight } from "react-icons/fi";
import { FaBars } from "react-icons/fa";
import MobileSidebar from "./MobileSidebar/MobileSidebar";

const Navbar = () => {
  const navigate = useNavigate();
  const { authUser, removeAuthUser } = useAuthStore();
  const [active, setActive] = useState(false);
  const [openDrop, setOpenDrop] = useState(false);
  const [showLink, setShowLink] = useState(false);
  const { pathname } = useLocation();
  const [loginModal, setLoginModal] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setOpenDrop(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const backgroundChange = () => {
      window.scrollY > 0 ? setActive(true) : setActive(false);
    };
    window.addEventListener("scroll", backgroundChange);
    return () => window.removeEventListener("scroll", backgroundChange);
  }, []);

  const handleLogout = async () => {
    try {
      await Axios.post(requests.logout);
      removeAuthUser();
      toast.success("Logged out successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  const links = [
    "Design Studio",
    "Marketing Solutions",
    "Content & Writing",
    "Video Creation",
    "Music Production",
    "Development & Tech",
    "Business Support",
    "Lifestyle Services",
    "AI Experts",
  ];

  const slideRight = () => {
    let slider = document.getElementById("navSlider");
    let maxScrollLeft = slider.scrollWidth - slider.clientWidth;
    slider.scrollLeft =
      slider.scrollLeft < maxScrollLeft ? slider.scrollLeft + 400 : 0;
  };

  return (
    <header
      className={`flex items-center justify-center w-full flex-col fixed top-0 transition-all z-20 ${
        active || pathname !== "/"
          ? "bg-white text-gray-800 shadow-sm"
          : "text-white"
      }`}
    >
      <div className="contain">
        <div className="w-full flex items-center justify-between py-4 relative">

          <MobileSidebar
            show={showLink}
            setShow={setShowLink}
            setLoginModal={setLoginModal}
          />

          {/* LOGO */}
          <div className="flex items-center gap-2">
            <span onClick={() => setShowLink(true)} className="lg:hidden">
              <FaBars size={24} />
            </span>

            <Link
              to="/"
              className="text-3xl font-extrabold tracking-wide"
            >
              <span className="text-primary">Flow</span>Hire
            </Link>
          </div>

          {/* NAV LINKS */}
          <nav className="flex items-center gap-6 font-medium text-sm">
            <div className="hidden lg:flex">Explore</div>

            <div className="hidden lg:flex items-center gap-2">
              <TfiWorld /> English
            </div>

            <div className="hidden lg:flex items-center gap-2">
              <BsCurrencyDollar /> USD
            </div>

            {authUser ? (
              <div
                className="relative flex items-center gap-3 cursor-pointer"
                onClick={() => setOpenDrop(!openDrop)}
              >
                <img
                  src={authUser.img || Avatar}
                  alt=""
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span>{authUser.username}</span>

                <div
                  ref={modalRef}
                  className={`absolute top-12 right-0 bg-white border rounded-md text-black p-3 w-[180px] ${
                    openDrop ? "flex flex-col gap-3" : "hidden"
                  }`}
                >
                  <NavLink to="/orders">Orders</NavLink>
                  <NavLink to="/messages">Messages</NavLink>
                  <div onClick={handleLogout}>Logout</div>
                </div>
              </div>
            ) : (
              <>
                <div
                  onClick={() => setLoginModal(true)}
                  className="cursor-pointer hidden sm:flex"
                >
                  Sign in
                </div>

                <NavLink
                  to="/join"
                  className="border py-2 px-5 rounded-md hover:bg-primary hover:text-white transition"
                >
                  Join
                </NavLink>
              </>
            )}
          </nav>
        </div>
      </div>

      {/* CATEGORY SLIDER */}
      <div
        className={`w-full border-b ${
          active || pathname !== "/" ? "flex" : "hidden"
        }`}
      >
        <div className="contain relative">
          <div
            id="navSlider"
            className="whitespace-nowrap overflow-x-auto py-3 text-sm text-gray-500"
          >
            {links.map((item, i) => (
              <span key={i} className="mx-4 cursor-pointer hover:text-primary">
                {item}
              </span>
            ))}
          </div>

          <span
            onClick={slideRight}
            className="absolute right-0 top-3 cursor-pointer"
          >
            <FiChevronRight />
          </span>
        </div>
      </div>

      <Login show={loginModal} setShow={setLoginModal} />
    </header>
  );
};

export default Navbar;
