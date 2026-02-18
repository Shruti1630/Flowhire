import React from "react";
import {
  BsTwitter,
  BsFacebook,
  BsInstagram,
  BsLinkedin,
  BsPinterest,
  BsCurrencyDollar,
} from "react-icons/bs";
import { TbMan } from "react-icons/tb";
import { TfiWorld } from "react-icons/tfi";
import { Link } from "react-router-dom";
import { footerLinks } from "../../data/data";
import MobileFooter from "./MobileFooter/MobileFooter";

const Footer = () => {
  const date = new Date();
  const year = date.getFullYear();

  const socialIcons = [
    { to: "https://twitter.com/", icon: BsTwitter },
    { to: "https://facebook.com/", icon: BsFacebook },
    { to: "https://linkedin.com/", icon: BsLinkedin },
    { to: "https://instagram.com/", icon: BsInstagram },
    { to: "https://pinterest.com/", icon: BsPinterest },
  ];

  return (
    <footer className="border-t w-full bg-gray-50 lg:py-14 lg:pb-6 pb-4 mt-10">
      <div className="contain">
        <div className="w-full flex flex-col gap-10">

          <div className="w-full hidden sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {footerLinks.map((item, i) => (
              <div key={i} className="flex flex-col gap-4">
                <h2 className="text-base font-semibold text-gray-800">
                  {item.title}
                </h2>

                <div className="flex flex-col gap-3">
                  {item.links.map((link, index) => (
                    <Link
                      to={link.to}
                      key={index}
                      className="text-gray-500 hover:text-primary transition duration-300"
                    >
                      {link.text}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <MobileFooter />

          <div className="w-full flex items-center justify-between border-t pt-6 flex-col gap-4 md:flex-row">

            <div className="flex items-center gap-4 flex-col md:flex-row">
              <div className="flex items-center select-none">
                <h2 className="text-2xl font-extrabold tracking-wide text-primary">
                  SkillNest
                </h2>
              </div>

              <p className="text-sm text-gray-400">
                © {year} SkillNest Marketplace. All rights reserved.
              </p>
            </div>

            <div className="flex items-center gap-6 flex-col md:flex-row">

              <div className="flex items-center gap-3 text-gray-500">
                {socialIcons.map((item, i) => (
                  <a
                    href={item.to}
                    target="_blank"
                    rel="noreferrer"
                    key={i}
                    className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-200 transition duration-300"
                  >
                    <item.icon size={18} />
                  </a>
                ))}
              </div>

              {/* LANGUAGE + CURRENCY */}
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-2 cursor-pointer hover:text-primary">
                  <TfiWorld />
                  English
                </div>

                <div className="flex items-center gap-2 cursor-pointer hover:text-primary">
                  <BsCurrencyDollar />
                  USD
                </div>

                <div className="w-10 h-10 border rounded-full flex items-center justify-center hover:bg-gray-200 transition cursor-pointer">
                  <TbMan size={18} />
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
