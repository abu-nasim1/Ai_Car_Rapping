import Container from "@/components/reusable/container/Container";
import { Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import contactImg from "../../assets/contact/contact.jpg";
import { BiSolidCube } from "react-icons/bi";
import { MdArrowOutward } from "react-icons/md";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";

export default function Contact() {
  const contactMethods = [
    {
      icon: <Phone className="w-8 h-8 mx-auto mb-4 text-blue-600" />,
      title: "Need Support?",
      description:
        "Have a question about setup, billing, or how to get the most out of your visualizer? Our support team is here to help you succeed.",
      email: "support@wrapmyride.ai",
    },
    {
      icon: <MessageCircle className="w-8 h-8 mx-auto mb-4 text-blue-600" />,
      title: "Talk to Sales",
      description:
        "Get in touch with our sales team to learn more about our products and how they can help your business grow.",
      email: "sales@wrapmyride.ai",
    },
    {
      icon: <Globe className="w-8 h-8 mx-auto mb-4 text-blue-600" />,
      title: "Online Center",
      description:
        "Find helpful resources, tutorials, and documentation to help you get the most out of our products.",
    },
  ];
    const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    console.log(data);
    reset()
  };


  return (
    <Container>
      <div className="space-y-16  lg:space-y-[120px]">
        {/* Hero Section */}

        <div className="min-h-[300px]   lg:min-h-[360px] p-5   relative  flex justify-center items-center">
          <img
            className="absolute inset-0 w-full h-full object-cover rounded-4xl "
            src={contactImg}
          />
          <div className="absolute inset-0 bg-white/40 rounded-4xl "></div>
          <div className="relative z-10">
            <h1 className="text-2xl md:text-4xl lg:text-[52px] text-center font-semibold text-[#2C2C2C] mb-5">
              We're Here to Help You Grow.
            </h1>
            <p className="text-lg text-center text-[#000000B2]">
              Whether you're ready to start, have a question about features, or
              need technical support, our team is just a click away.
            </p>
          </div>
        </div>

        {/* Ways to Get in Touch */}
        <div className="">
          <h2 className=" text-2xl md:text-4xl lg:text-[45px] font-semibold text-center mb-10 lg:mb-16">
            Ways to Get in Touch
          </h2>

          {/* Contact Methods */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className="relative group rounded-3xl cursor-pointer p-px bg-transparent0 hover:from-pink-500 hover:to-blue-500 transition-colors duration-500  hover:bg-gradient-to-r from-[#FF6A3D] via-[#C94FCB] to-[#00BCD4]"
              >
                <div
                  key={index}
                  className="text-center p-6 rounded-3xl h-full bg-[#F5F5F5]"
                >
                  <div>
                    <BiSolidCube className="lg:h-10 lg:w-10 h-8 w-8 text-center inline-block " />
                    <h3 className="font-medium mt-4 text-xl lg:text-3xl mb-5">
                      {method.title}
                    </h3>
                    <p className=" text-[#000]">{method.description}</p>
                    {method?.email ? (
                      <p className="mt-5 md:mt-8 text-[#3F51B5] font-[500]">
                        📧{method.email}
                      </p>
                    ) : (
                      <span className=" bg-gradient-to-r mt-8 inline-block from-[#FF6A3D] via-[#C94FCB] to-[#00BCD4] p-px rounded-full">
                        <button className="bg-white  cursor-pointer text-black px-6 text-sm rounded-full py-3  font-medium hover:bg-gray-100 transition-colors">
                          Book a Demo{" "}
                          <MdArrowOutward className="inline-block text-xl" />
                        </button>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
        </div>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-32">
          <div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold mb-6">
              Leave a Message
            </h2>
            <p className="text-gray-600 mb-4 md:mb-6">
              Prefer to send a quick note? Fill out the form below, and we’ll
              get back to you within one business day.
            </p>
            <div className="mt-6 space-y-2 md:space-y-4">
              <p className="flex items-center gap-3 text-[#2C2C2C]">
                {" "}
                <Mail size={22} />{" "}
                <span className="text-lg">hello@wrapmyride.ai</span>
              </p>
              <p className="flex items-center gap-3 text-[#2C2C2C]">
                {" "}
                <Phone size={22} />{" "}
                <span className="text-lg">+1 (555) 000-0000</span>
              </p>
              <p className="flex items-center gap-3 text-[#2C2C2C]">
                {" "}
                <MapPin size={22} />{" "}
                <span className="text-lg">
                  123 Sample St, Sydney NSW 2000 AU
                </span>
              </p>
            </div>
          </div>

          {/* <form className="space-y-5">
            <div>
              <label className="block text-[#2C2C2C]  mb-1">First name</label>
              <input
                type="text"
                name="firstName"
                required={true}
                className=" border border-[#0000001F] px-3 w-full rounded-full bg-[#F5F5F5] py-2 "
              />
            </div>

            <div>
              <label className="block text-[#2C2C2C]  mb-1">Email</label>
              <input
                type="email"
                name="email"
                required={true}
                className=" border border-[#0000001F] px-3 w-full rounded-full bg-[#F5F5F5] py-2 "
              />
            </div>
            <div>
              <label className="block text-[#2C2C2C]  mb-1">
                How Can We Help You?
              </label>
              <select
                id="topic"
                name="topic"
                required
                className="border placeholder:text-[#2C2C2C] border-[#0000001F] px-3 w-full rounded-full bg-[#F5F5F5] py-2"
              >
                <option value="">Please choose an option</option>
                <option value="support">Support</option>
                <option value="sales">Sales</option>
                <option value="general">General Inquiry</option>
              </select>
            </div>

            <div>
              <label className="block text-[#2C2C2C]  mb-1">
                Message 
              </label>
              <textarea
                name="message"
                required
                placeholder="Tell us how we can help..."
                className="w-full border border-[#0000001F] px-5 py-4 rounded-2xl bg-[#F5F5F5] min-h-[120px]"
              />
            </div>
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  required
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </div>
              <div className="ml-2 text-xm">
                <label htmlFor="terms" className=" text-[#2C2C2C]">
                  I accept the
                  <a href="/terms" target="_blank" className="underline ">
                    Terms & Policy
                  </a>
                  .
                </label>
              </div>
            </div>
            <button
              type="submit"
              className="bg-black cursor-pointer text-white px-6 text-sm rounded-full py-3  font-medium hover:bg-gray-800 transition-colors"
            >
              Send Message
            </button>
          </form> */}
           <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="block text-[#2C2C2C] mb-1">First name</label>
        <input
          type="text"
          {...register("firstName", { required: true })}
          className="border border-[#0000001F] px-3 w-full rounded-full bg-[#F5F5F5] py-2"
        />
        {errors.firstName && (
          <p className="text-red-500 text-xs mt-1">This field is required.</p>
        )}
      </div>

      <div>
        <label className="block text-[#2C2C2C] mb-1">Email</label>
        <input
          type="email"
          {...register("email", { required: true })}
          className="border border-[#0000001F] px-3 w-full rounded-full bg-[#F5F5F5] py-2"
        />
        {errors.email && (
          <p className="text-red-500 text-xs mt-1">This field is required.</p>
        )}
      </div>

      <div>
        <label className="block text-[#2C2C2C] mb-1">How Can We Help You?</label>
        <select
          {...register("topic", { required: true })}
          className="border placeholder:text-[#2C2C2C] border-[#0000001F] px-3 w-full rounded-full bg-[#F5F5F5] py-2"
        >
          <option value="">Please choose an option</option>
          <option value="support">Support</option>
          <option value="sales">Sales</option>
          <option value="general">General Inquiry</option>
        </select>
        {errors.topic && (
          <p className="text-red-500 text-xs mt-1">Please select an option.</p>
        )}
      </div>

      <div>
        <label className="block text-[#2C2C2C] mb-1">Message</label>
        <textarea
          {...register("message", { required: true })}
          placeholder="Tell us how we can help..."
          className="w-full border border-[#0000001F] px-5 py-4 rounded-2xl bg-[#F5F5F5] min-h-[120px]"
        />
        {errors.message && (
          <p className="text-red-500 text-xs mt-1">This field is required.</p>
        )}
      </div>

      <div className="flex items-start">
        <div className="flex items-center h-5">
          <input
            id="terms"
            type="checkbox"
            {...register("terms", { required: true })}
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
        </div>
        <div className="ml-2 text-xm">
          <label htmlFor="terms" className="text-[#2C2C2C]">
            I accept the{" "}
            <a href="/terms" target="_blank" className="underline">
              Terms & Policy
            </a>
            .
          </label>
        </div>
      </div>
      {errors.terms && (
        <p className="text-red-500 text-xs mt-1">
          You must accept the terms and policy.
        </p>
      )}

      <button
        type="submit"
        className="bg-black cursor-pointer text-white px-6 text-sm rounded-full py-3 font-medium hover:bg-gray-800 transition-colors"
      >
        Send Message
      </button>
    </form>
        </div>
      </div>
    </Container>
  );
}
