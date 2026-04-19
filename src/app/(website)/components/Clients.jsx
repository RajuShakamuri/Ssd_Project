import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

function Clients() {
  const clientReviews = [
    {
      id: 1,
      rating: 5,
      review:
        "InnovateCorp transformed our business with their exceptional web platform. The team's expertise and dedication exceeded our expectations, delivering a solution that increased our revenue by 200%.",
      name: "Alex Thompson",
      title: "CEO, TechStart Inc.",
      company: "TechStart Inc.",
    },
    {
      id: 2,
      rating: 4.5,
      review:
        "Working with InnovateCorp was a game-changer for our mobile app project. Their attention to detail and user-centric approach resulted in an app that our customers absolutely love.",
      name: "Maria Garcia",
      title: "Director of Operations",
      company: "Global Solutions Ltd.",
    },
    {
      id: 3,
      rating: 3,
      review:
        "The analytics dashboard they built for us provides incredible insights into our financial data. The team's expertise in data visualization and cloud architecture is outstanding.",
      name: "James Wilson",
      title: "Founder",
      company: "FinanceFlow",
    },
  ];

  return (
    <section className="bg-[#F8FAFC] py-20 px-6">
      {/* Heading */}
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0F3D5E]">
          What Our Clients Say
        </h1>
        <p className="text-gray-500 text-lg">
          Don't just take our word for it. Here's what our satisfied clients have to say about their experience working with SSD TechInfra Solutions.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {clientReviews.map((item) => (
          <div
            key={item.id}
            className="bg-white p-10 rounded-2xl shadow-md hover:shadow-xl transition"
          >
            {/* Dynamic Stars */}
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => {
                if (i < Math.floor(item.rating)) {
                  return (
                    <FaStar key={i} className="text-yellow-400" />
                  );
                } else if (i < item.rating) {
                  return (
                    <FaStarHalfAlt key={i} className="text-yellow-400" />
                  );
                } else {
                  return (
                    <FaRegStar key={i} className="text-gray-300" />
                  );
                }
              })}
            </div>

            {/* Review */}
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              "{item.review}"
            </p>

            {/* Client Info */}
            <div>
              <h3 className="font-semibold text-[#0F3D5E]">
                {item.name}
              </h3>
              <p className="text-sm text-gray-500">{item.title}</p>
              <p className="text-sm text-gray-400">{item.company}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Clients;