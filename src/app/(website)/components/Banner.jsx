function Banner() {
  return (
    <section className="relative w-full h-[90vh]">
      {/* Background Image */}
      <img
        src="/Images/Banner/villaimg.jpg"
        alt="Banner"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6 text-white">
        <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold leading-tight">
          Building the Future of <br /> Digital Innovation
        </h1>

        <p className="text-sm sm:text-lg lg:text-2xl text-gray-200 max-w-3xl mt-4">
          We transform ideas into powerful digital solutions that drive growth,
          enhance user experiences, and propel businesses forward.
        </p>
      </div>

      {/* Stats Section */}
      <div className="absolute bottom-10 w-full flex justify-center px-6">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl px-6 py-4 flex gap-8 sm:gap-12 text-white text-center shadow-lg">
          <div>
            <p className="text-2xl sm:text-3xl font-bold">25+</p>
            <p className="text-sm text-gray-200">Projects Completed</p>
          </div>

          <div>
            <p className="text-2xl sm:text-3xl font-bold">98%</p>
            <p className="text-sm text-gray-200">Client Satisfaction</p>
          </div>

          <div>
            <p className="text-2xl sm:text-3xl font-bold">10+</p>
            <p className="text-sm text-gray-200">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;