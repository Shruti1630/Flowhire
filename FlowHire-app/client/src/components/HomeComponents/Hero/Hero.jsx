import React from "react";
import { FiSearch } from "react-icons/fi";
import { buttons } from "../../../data/data";
import { useFormik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";

/* USING USERS.PNG FOR HERO */
import heroImage from "../../../assets/images/users.png";

const Hero = () => {
  const navigate = useNavigate();

  const initialValues = {
    input: "",
  };

  const validationSchema = yup.object({
    input: yup.string().required("Required"),
  });

  const onSubmit = async (payload, actions) => {
    navigate(`/gigs?search=${payload.input}`);
    await new Promise((resolve) => setTimeout(resolve, 500));
    actions.resetForm();
  };

  const { values, handleBlur, handleChange, handleSubmit, touched, errors } =
    useFormik({
      initialValues,
      validationSchema,
      onSubmit,
    });

  return (
    <section className="w-full bg-[#0f172a] h-screen lg:h-[110vh] text-white pt-20 relative overflow-hidden">
      
      {/* LEFT CONTENT */}
      <div className="contain flex flex-col items-start justify-center h-full relative z-10">
        <div className="flex flex-col items-start justify-start gap-6 w-full">

          {/* NEW ORIGINAL HEADING */}
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-semibold leading-[120%]">
            Hire Talent. <br />
            <span className="font-light text-blue-400">
              Build Faster with FlowHire
            </span>
          </h2>

          {/* SEARCH BAR */}
          <div className="flex flex-col lg:flex-row items-center w-full gap-5 lg:w-[650px] bg-white h-[55px] rounded-lg relative shadow-lg">
            <div className="flex items-center justify-start gap-2 w-full h-full">
              <span
                className={`text-gray-500 pl-3 ${
                  errors.input && touched.input
                    ? "placeholder:text-red-500"
                    : ""
                }`}
              >
                <FiSearch size={18} />
              </span>

              <input
                type="text"
                value={values.input}
                onChange={handleChange}
                onBlur={handleBlur}
                name="input"
                placeholder='Search "web developer", "logo design"...'
                className="w-full h-full bg-transparent outline-none text-gray-700"
              />
            </div>

            <button
              onClick={handleSubmit}
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 transition-all h-full lg:w-[150px] absolute top-16 lg:relative lg:top-0 rounded-lg lg:rounded-l-none w-full font-medium"
            >
              Search
            </button>
          </div>

          <div className="flex items-center gap-3 flex-wrap sm:flex-row">
            <span className="text-gray-300">Trending:</span>
            {buttons.map((item, i) => (
              <button
                key={i}
                className="border border-gray-400 hover:bg-blue-600 hover:border-blue-600 transition-all outline-none py-1 px-3 rounded-2xl text-sm"
              >
                {item.text}
              </button>
            ))}
          </div>
        </div>
      </div>
      <img
        src={heroImage}
        alt="FlowHire community of freelancers"
        className="hidden lg:block absolute top-0 right-0 h-full w-full object-cover opacity-90"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172ac9] to-transparent"></div>
    </section>
  );
};

export default Hero;