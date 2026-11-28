
export default function Testimonials() {
  const reviews = [
    {
      name: "Palani",
      role: "Yanira Computer Education Student",
      date: "27/11/2026",
      photo: "/images/palani.jpg",
      video: "/videos/palani.mp4",
    },
    {
      name: "Asha harani",
      role: "Yanira Computer Education Student",
      review:
        "We are good teaching for computer class very clear course explanation mam thank you so much mam 🙏🥰🥰🥰💞",
    },
    {
      name: "Nirosha",
      role: "Yanira Computer Education Student",
      review:
        "I had a great learning experience at this Computer Education Center. The trainers are knowledgeable, supportive, and explain concepts clearly. The practical sessions helped me gain hands-on experience and improve my computer skills. The learning environment is friendly and well-organized. I highly recommend this institute to anyone looking to enhance their computer knowledge.",
    },
    {
      name: "Kanishka mohan",
      role: "Annai Valarmathi Tuition Center Student",
      review:
        "Excellent coaching with trained teachers.Highly recommendable for 10th to 12th students.",
    },
    {
      name: "Pradeep Anbazhagan",
      role: "Annai Valarmathi Tuition Center Student",
      review:
        "The Excellent coaching center in Thiruverkadu. They provide various courses and tuition classes, kids pre school. Safe environment and great and experienced faculties.",
    },
    {
      name: "Vijay",
      role: "Annai Valarmathi Tuition Center Student",
      review:
        "One of the best Tution in Thiruverkadu, well qualified & experienced faculty staffs, personal mentors, peaceful study environment for each boards, the founder of Annai valarmathi Sigamani sir thankyou for giving the knowledge.",
    },
    {
      name: "Divya",
      role: "Parent (Golden Miracle Play School)",
      review:
        "Well education and activities It is very secured place for our lovable kids. And also the teachers are very friendly and supportive. My kid is very happy to go to school everyday. Thank you for giving a good education and activities for our kids and also thank for you are lovable teachers 🫰🤩.",
    },
    {
      name: "Srikanth Sri",
      role: "Parent (Golden Miracle Play School)",
      review:
        "Activity based teaching friendly approach by the teachers all are good",
    },
    {
      name: "Mohanalakshmi",
      role: "Parent (Golden Miracle Play School)",
      review:
        "Well education, It is very secured place for our lovable kids❤❤❤❤❤❤❤I recommend this school for learning discipline activities",
    },
  ];

  return (
    <section className="bg-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center">
          <p className="text-yellow-400 uppercase tracking-[0.3em] text-sm">
            Testimonials
          </p>

          <h2 className="text-white text-5xl font-bold mt-3">
            What People Say
          </h2>

          <p className="text-gray-400 mt-4">
            Real experiences and feedback from our students and parents.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-yellow-400/50 hover:-translate-y-2 transition duration-300"
            >

              <div className="text-yellow-400 text-3xl mb-5">
                ❝
              </div>

              {/* Student Photo */}
              {item.photo && (
                <div className="mb-6">
                  <div className="overflow-hidden rounded-2xl border border-white/10">
                    <img
                      src={item.photo}
                      alt={`${item.name} - Student`}
                      onClick={() =>
                        window.open(item.photo, "_blank")
                      }
                      className="w-full h-72 object-contain bg-black cursor-pointer hover:scale-105 transition duration-500"
                    />
                  </div>

                  <p className="text-gray-500 text-xs mt-2 text-center">
                    Click image to view full size
                  </p>
                </div>
              )}

              {/* Review Text */}
              {item.review && (
                <p className="text-gray-300 leading-relaxed">
                  "{item.review}"
                </p>
              )}

              {/* Student Video */}
              {item.video && (
                <div className="mt-6">
                  <video
                    controls
                    preload="metadata"
                    playsInline
                    className="w-full rounded-xl bg-black"
                  >
                    <source src={item.video} type="video/mp4" />
                    Your browser does not support video.
                  </video>

                  <p className="text-gray-500 text-xs mt-2">
                    Student Experience Video
                  </p>
                </div>
              )}

              {/* Student Details */}
              <h3 className="text-white font-bold mt-6">
                {item.name}
              </h3>

              <p className="text-yellow-400 text-sm mt-1">
                {item.role}
              </p>

              {item.date && (
                <p className="text-gray-500 text-xs mt-3">
                  Posted on: {item.date}
                </p>
              )}

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
