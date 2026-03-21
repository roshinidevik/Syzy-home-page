import React from "react";
import { Layers, Code, Palette, Cloud } from "lucide-react";

const Skills = () => {
  return (
    <div>
      <div className="bg-teal-50 px-10 py-20 text-center">
        <p className="text-teal-600 text-sm font-semibold tracking-wider">
          TECHNOLOGY ECOSYSTEM
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mt-3">
          Powered by Modern Tech Stacks
        </h2>
        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          Our curated architecture ensures scalability, speed, and seamless
          integaration across the entire digital lifecycle.
        </p>
      </div>
      <div className="flex flex-wrap md:flex-nowrap justify-between items-stretch mt-12 p-8">
        <div className="w-260px bg-white p-10 rounded-2xl shadow-sm hover:shadow-md transition text-left">
          <div className="p-3 bg-blue-100 rounded-lg w-fit mb-4">
            <Layers className="text-blue-500" />
          </div>
          <h3 className="font-semibold text-lg mb-3">Core Frameworks</h3>

          <ul className="text-gray-500 text-sm space-y-2">
            <li>• React.js</li>
            <li>• Next.js</li>
            <li>• Server Components</li>
            <li>• React Native</li>
            <li>• Progressive Web Apps</li>
            <li>• Single Page Apps</li>
          </ul>
        </div>

        <div className="w-260px bg-white p-10 rounded-2xl shadow-sm hover:shadow-md transition text-left">
          <div className="p-3 bg-green-100 rounded-lg w-fit mb-4">
            <Code className="text-green-500" />
          </div>
          <h3 className="font-semibold text-lg mb-3">Language & Logic</h3>
          <ul className="text-gray-500 text-sm space-y-2">
            <li>• TypeScript</li>
            <li>• JavaScript (ES6+)</li>
            <li>• Node.js</li>
            <li>• Type-Safe APIs</li>
            <li>• Strict Type Checking</li>
            <li>• OOP</li>
          </ul>
        </div>
        <div className="w-260px bg-white p-12 rounded-2xl shadow-sm hover:shadow-md transition text-left">
          <div className="p-3 bg-purple-100 rounded-lg w-fit mb-4">
            <Palette className="text-purple-500" />
          </div>
          <h3 className="font-semibold text-lg mb-3">Styling & UI</h3>
          <ul className="text-gray-500 text-sm space-y-2">
            <li>• Tailwind CSS</li>
            <li>• Framer Motion</li>
            <li>• Responsive Design</li>
            <li>• CSS-in-JS</li>
            <li>• Headless UI</li>
            <li>• Design Systems</li>
          </ul>
        </div>
        <div className="w-260px bg-white p-12 rounded-2xl shadow-sm hover:shadow-md transition text-left">
          <div className="p-3 bg-cyan-100 rounded-lg w-fit mb-4">
            <Cloud className="text-cyan-500" />
          </div>
          <h3 className="font-semibold text-lg mb-3">Cloud & Infra</h3>
          <ul className="text-gray-500 text-sm space-y-2">
            <li>• AWS</li>
            <li>• Serverless</li>
            <li>• CloudFront</li>
            <li>• S3 & Lambda</li>
            <li>• CI/CD</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Skills;
