import React from "react";
import Image, { StaticImageData } from "next/image";
type Props = {
  icon: StaticImageData;
  name: string;
  description: string;
};

const ServicesCard = ({ icon, name, description }: Props) => {
  return (
    <div className="">
      <Image src={icon} alt="icon" width={60} height={60} />
      <h1 className="mt-6 text-xl md:text-2xl font-bold text-gray-200">
        {name}
      </h1>
      <p className="mt-6 text-gray-300">{description}</p>
    </div>
  );
};

export default ServicesCard;
