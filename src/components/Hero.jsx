import { Download, Mail } from "lucide-react";
import insta from "../assets/insta.png";
import youtube from "../assets/youtube.png";
import github from "../assets/github.png";
import tiktok from "../assets/tiktok.png";
import cv from "../assets/cv.pdf";
import hero from "../assets/hero.jpg";

const Hero = ({ darkMode }) => {
  const socialIcons = [
    { icon: insta, alt: "Instagram" },
    { icon: youtube, alt: "YouTube" },
    { icon: github, alt: "GitHub" },
    { icon: tiktok, alt: "TikTok" },
  ];
  const darkTheme = {
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    buttonSecondary: "text-white border-2 border-orange-500",
    decorativeCircle: "bg-orange-500 opacity-10",
  };
  const lightTheme = {
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-700",
    buttonSecondary: "text-gray-800 border-2 border-orange-500",
    decorativeCircle: "bg-orange-500 opacity-10",
  };
  const theme = darkMode ? darkTheme : lightTheme;

  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-screen flex items-center body-font"
    >
      <div className="container mx-auto px-4 sm:px-8 lg:px-14 py-12 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="flex justify-center lg:justify-start gap-5 mb-6 w-full">
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-110 transition duration-300"
                >
                  <img
                    src={social.icon}
                    alt={social.alt}
                    className={`w-8 h-8 sm:w-10 sm:h-10 ${
                      darkMode ? "brightness-75" : ""
                    }`}
                  />
                </a>
              ))}
            </div>
            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-5 ${theme.textPrimary}`}
            >
              Hi, I'm Mohsin.
            </h1>
            <p className={`max-w-lg mb-8 leading-8 ${theme.textSecondary}`}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis
              et harum dolorem sit minus illo nostrum? Tempore, nobis recusandae
              neque exercitationem.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <a href={cv} download>
                <button className="w-full sm:w-auto inline-flex items-center justify-center  ${theme.buttonSecondary} border-0 py-3 px-6 sm:px-8 hover:shadow-[0_0_40px_rgb(255,165,0,0.7)] px-8 py-3 rounded-full bg-linear-to-r from-orange-500 to-amber-500 text-white font-semibold hover:scale-105 transition">
                  <Download className="w-5 h-5 mr-2" />
                  Download CV
                </button>
              </a>

              <a href="#contact">
                <button
                  className={`w-full sm:w-auto inline-flex items-center justify-center ${theme.buttonSecondary} border-0 py-3 px-6 sm:px-8 hover:shadow-[0_0_40px_rgb(255,165,0,0.7)] rounded-full text-base sm:text-lg font-semibold transition-all duration-300 transform hover:scale-105`}
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Contact Me
                </button>
              </a>
            </div>
          </div>
          <div className="w-full lg:w-1/2 flex justify-center mt-10 lg:mt-0">
            <img
              src={hero}
              alt="Hero"
              className=" w-64 sm:w-80 md:w-96 lg:w-[450px] xl:w-[520px] h-auto rounded-3xlobject-cover shadow-2xl hover:scale-105 transition-all duration-500"
            />
          </div>
        </div>
      </div>
      <div
        className={`absolute -top-20 -left-20 w-52 h-52 ${theme.decorativeCircle} rounded-full blur-3xl hidden lg:block`}
      ></div>
    </section>
  );
};

export default Hero;
