import React from "react";
import ResumeCard from "./ResumeCard";
export default function ExperienceEducation() {
  return (
    <section className="py-20  text-white" id="resume">
      <div className="container mx-auto text-center md:w-[50%] w-full px-6">
        {/* Work Experience */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-white">
            My Work <span className="text-cyan-400">Experience</span>
          </h2>
          {/* Backend */}
          <div className="bg-[#141627] p-6 rounded-2xl shadow-lg mb-6">
            <h3 className="text-xl font-semibold mb-2">
              Training in Front-End (Rearc + Next.js)
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Trained at - Web Masters Company, working in a professional
              collaborative team. - Gained hands-on experience with
              (Git/GitHub), teamwork, branching strategies, and code reviews.{" "}
              <br />
              Worked on real projects with (full API integration), including
              authentication, CRUD operations, and deployment.
            </p>
          </div>
          {/* Full-Stack */}
          <div className="bg-[#141627] p-6 rounded-2xl shadow-lg mb-6">
            <h3 className="text-xl font-semibold mb-2">
              Full-Stack Developer (Next.js + Prisma + APIs + Strapi)
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Developed full-stack applications using Next.js 16, Prisma,
              PostgreSQL, and REST APIs. Built advanced E-commerce systems
              including authentication, product management, cart, checkout,
              Stripe payments, and responsive UI with Tailwind.
            </p>
          </div>
          {/* Front-End */}
          <div className="bg-[#141627] p-6 rounded-2xl shadow-lg mb-6">
            <h3 className="text-xl font-semibold mb-2">
              Front-End Developer (React.js + Tailwind CSS)
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Built fast, responsive, and animated UIs using React and Tailwind.
              Delivered multiple landing pages with smooth animations, a
              portfolio website, To‑Do app, and Quiz application.
            </p>
          </div>
          {/* Backend */}
          {/* <div className="bg-[#141627] p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-semibold mb-2">
              Backend Developer (Node.js + Express)
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Created efficient backend APIs using Node.js and Express,
              including JWT authentication, CRUD operations, API integrations,
              and database handling with PostgreSQL and MongoDB.
            </p>
          </div> */}
        </div>
      </div>
    </section>
  );
}
