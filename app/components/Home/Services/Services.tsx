import React from "react";
import ServicesCard from "./ServicesCard";
import s1 from "../../../../public/images/s1.png";
import s2 from "../../../../public/images/s2.png";
import s3 from "../../../../public/images/s3.png";
import s4 from "../../../../public/images/s4.png";

const Services = () => {
  return (
    <div className="py-16" id="services">
      <h1 className="text-center text-2xl md:text-4xl lg:text-5xl font-bold text-white">
        Colleborate with brand <br /> and agencies to create <br />
        impactful results
      </h1>
      <div className="w-[90%] sm:w-[70%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-20 items-center">
        <div>
          <ServicesCard
            icon={s1}
            name="UI and UX"
            description="Designing interfaces that are intuitive, efficient, and enjoyable to use."
          />
        </div>
        <div>
          <ServicesCard
            icon={s2}
            name="Web and Mobile App"
            description="Creating interactive and user-friendly applications for the web and mobile platforms."
          />
        </div>
        <div>
          <ServicesCard
            icon={s3}
            name="Design & Creative"
            description="Creating visually appealing and engaging designs for a variety of purposes."
          />
        </div>
        <div>
          <ServicesCard
            icon={s4}
            name="Development"
            description="Creating software and applications that meet the needs of users and businesses."
          />
        </div>
      </div>
    </div>
  );
};

export default Services;
