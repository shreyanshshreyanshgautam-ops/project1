import { Mail, ShieldCheck, BarChart3 } from "lucide-react";

function Features() {
  const features = [
    {
      icon: <Mail size={40} className="text-indigo-600" />,
      title: "Lead Collection",
      desc: "Capture customer leads using beautiful signup forms.",
    },
    {
      icon: <ShieldCheck size={40} className="text-indigo-600" />,
      title: "Email Verification",
      desc: "Automatically verify every email before activation.",
    },
    {
      icon: <BarChart3 size={40} className="text-indigo-600" />,
      title: "Analytics",
      desc: "Monitor growth with insightful dashboards.",
    },
  ];

  return (
    <section id="features" className="py-24 bg-gray-100">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-14">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow hover:shadow-xl transition"
            >
              {feature.icon}

              <h3 className="text-2xl font-semibold mt-5">
                {feature.title}
              </h3>

              <p className="mt-3 text-gray-600">
                {feature.desc}
              </p>
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}

export default Features;