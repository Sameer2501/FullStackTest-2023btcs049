import React from "react";

const Client = () => {
  const clients = [
    { name: "BAR 121", logo: "https://media.designrush.com/inspiration_images/732076/conversions/Louis-Vuitton-Logo-SVG-mobile.jpg" },
    { name: "HUNTER", logo: "https://web.dev/static/learn/testing/card.png" },
    { name: "Loco Graphix", logo: "https://media.designrush.com/inspiration_images/732076/conversions/Louis-Vuitton-Logo-SVG-mobile.jpg" },
    { name: "Mid Dreams", logo: "https://play-lh.googleusercontent.com/w_ZBUDG0Yrx5CDo5IShlo1nkjHzZTUIe6yQABGVRBMpcI2Nb2eh7T2pgFBeFMyzaMuf1" },
    { name: "DAVE JONES", logo: "https://www.gstatic.com/devrel-devsite/prod/vf0eb6f8ebad49d1e3523c3ee6bef7563a09624802753ccc3d816c9b276e850fd/web/images/touchicon-180.png" },
  ];

  return (
    <section className="bg-violet-50 py-12 scroll-mt-20" id="clients">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h3 className="uppercase text-gray-700 font-semibold tracking-wider mb-6">
          Our Happy Clients
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 items-center justify-center">
          {clients.map((client, index) => (
            <div key={index} className="flex justify-center">
              <img
                src={client.logo}
                alt={client.name}
                className="md:h-20 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Client;
