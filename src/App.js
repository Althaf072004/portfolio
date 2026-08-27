import React from "react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-blue-400">
            Mohamed Althaf
          </h1>
          <p className="text-lg text-gray-300 mt-2">
            Full Stack Developer (MERN Stack)
          </p>
        </div>

        {/* About */}
        <section className="bg-slate-800 p-6 rounded-xl shadow-lg mb-6 hover:scale-105 transition">
          <h2 className="text-2xl font-semibold text-blue-300 mb-2">
            About Me
          </h2>
          <p className="text-gray-300">
            I am a Full Stack Developer skilled in React.js, Node.js, and MySQL.
            I build scalable web applications with secure authentication and
            RESTful APIs. Passionate about clean code and performance.
          </p>
        </section>

        {/* Skills */}
        <section className="bg-slate-800 p-6 rounded-xl shadow-lg mb-6 hover:scale-105 transition">
          <h2 className="text-2xl font-semibold text-blue-300 mb-3">
            Skills
          </h2>

          <div className="flex flex-wrap gap-2">
            {[
              "MERN Stack",
              "REST APIs",
              "CRUD Operations",
              "JWT Auth",
              "MySQL",
              "Git & GitHub"
            ].map((skill, index) => (
              <span
                key={index}
                className="bg-blue-500 px-3 py-1 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="bg-slate-800 p-6 rounded-xl shadow-lg mb-6">
          <h2 className="text-2xl font-semibold text-blue-300 mb-4">
            Projects
          </h2>

          <div className="grid gap-4">

            {/* Project 1 */}
            <div className="bg-slate-700 p-4 rounded-lg hover:scale-105 transition">
              <h3 className="text-xl font-bold text-yellow-400">
                Ration Smart Card System
              </h3>
              <p className="text-gray-300 mt-1">
                Full-stack application with authentication, admin dashboard,
                and payment system using MERN stack.
              </p>
              <div className="mt-2 flex gap-3">
                <a href="#" className="bg-blue-500 px-3 py-1 rounded text-sm">
                  GitHub
                </a>
                <a href="#" className="bg-green-500 px-3 py-1 rounded text-sm">
                  Live Demo
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-slate-700 p-4 rounded-lg hover:scale-105 transition">
              <h3 className="text-xl font-bold text-yellow-400">
                E-Commerce Mini App
              </h3>
              <p className="text-gray-300 mt-1">
                Built product listing, cart, and order management using MERN stack
                with API integration.
              </p>
              <div className="mt-2 flex gap-3">
                <a href="#" className="bg-blue-500 px-3 py-1 rounded text-sm">
                  GitHub
                </a>
                <a href="#" className="bg-green-500 px-3 py-1 rounded text-sm">
                  Live Demo
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* Contact */}
        <section className="bg-slate-800 p-6 rounded-xl shadow-lg text-center">
          <h2 className="text-2xl font-semibold text-blue-300 mb-2">
            Contact
          </h2>
          <p className="text-gray-300">Email: mohammedalththaf66@gmail.com</p>
          <p className="text-gray-300">Phone: +91 7548854902</p>
        </section>

      </div>
    </div>
  );
}