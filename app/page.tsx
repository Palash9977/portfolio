"use client";

import { motion } from "framer-motion";

export default function Page() {
  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden">

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-[14vw] font-extrabold tracking-tight"
        >
          PALASH
        </motion.h1>

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="text-[14vw] font-extrabold tracking-tight text-gray-700"
        >
          PATEL
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-gray-400 tracking-widest uppercase"
        >
          Data Analyst • Fraud Detection • SQL
        </motion.p>
      </section>

      {/* INTRO */}
      <section className="px-6 md:px-20 py-32 text-center">
        <h2 className="text-4xl md:text-6xl font-bold leading-tight">
          I investigate data like a system — not just numbers.
        </h2>

        <p className="mt-8 text-gray-400 max-w-2xl mx-auto text-lg">
          I specialize in identifying patterns, detecting anomalies, and solving real-world problems using SQL, Python, and BI tools.
        </p>
      </section>

      {/* DASHBOARD */}
      <section className="px-6 md:px-20 py-32">
        <h2 className="text-4xl font-bold mb-16 text-center">Insights</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            { label: "Anomalies", value: "120+" },
            { label: "Data Rows", value: "50K+" },
            { label: "Accuracy", value: "25%" }
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.08 }}
              className="p-10 border border-gray-800 rounded-xl text-center"
            >
              <p className="text-4xl font-bold">{item.value}</p>
              <p className="text-gray-500 mt-2">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="py-24 overflow-hidden">
        <h2 className="text-4xl font-bold mb-12 text-center">Skills</h2>

        <div className="overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="whitespace-nowrap text-2xl md:text-4xl font-semibold text-gray-400"
          >
            SQL • PYTHON • POWER BI • EXCEL • FRAUD ANALYSIS • ETL • DATA CLEANING • DASHBOARDS • SQL • PYTHON • POWER BI • EXCEL • FRAUD ANALYSIS • ETL
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="px-6 md:px-20 py-32">
        <h2 className="text-4xl font-bold mb-16 text-center">Experience</h2>

        <div className="space-y-12 max-w-3xl mx-auto">
          <div>
            <h3 className="text-2xl font-semibold">Concentrix (Avalon)</h3>
            <p className="text-gray-400">Technical Advisor • 2025 – Present</p>
            <p className="text-gray-500 mt-2">
              Worked on fraud detection, analyzed user behavior, and reduced recurring issues by identifying patterns.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold">Wagefi</h3>
            <p className="text-gray-400">Data Analyst Intern</p>
            <p className="text-gray-500 mt-2">
              Built dashboards and performed SQL analysis to track KPIs and detect anomalies.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold">Codesoft</h3>
            <p className="text-gray-400">Python Intern</p>
            <p className="text-gray-500 mt-2">
              Developed automation scripts and integrated SQL workflows for data processing.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-6 md:px-20 py-32">
        <h2 className="text-4xl font-bold mb-16 text-center">Projects</h2>

        <div className="grid md:grid-cols-2 gap-10">
          {[
            {
              title: "Fraud Detection",
              desc: "Analyzed transactional datasets to detect anomaly patterns and suspicious behavior using SQL and Python. Focused on identifying fraud signals and improving detection accuracy.",
              tech: "SQL • Python • Pattern Analysis"
            },
            {
              title: "Terrorism Analysis",
              desc: "Explored global terrorism data to uncover trends, high-risk regions, and attack patterns. Used exploratory data analysis and visualization for insights.",
              tech: "Python • EDA • Visualization"
            },
            {
              title: "Retail Analysis",
              desc: "Analyzed retail sales data to identify customer behavior, revenue trends, and anomalies. Generated insights to support business decisions.",
              tech: "SQL • Python • BI"
            },
            {
              title: "Bitcoin Analysis",
              desc: "Studied Bitcoin price movements and volatility using time-series analysis. Identified trends and patterns in historical crypto data.",
              tech: "Python • Time Series • Data Analysis"
            }
          ].map((proj, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-8 border border-gray-800 rounded-xl"
            >
              <h3 className="text-2xl font-semibold">{proj.title}</h3>
              <p className="text-gray-500 mt-3">{proj.desc}</p>
              <p className="text-gray-700 mt-4 text-sm tracking-widest uppercase">{proj.tech}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* RESUME */}
      <section className="px-6 md:px-20 py-32 text-center">
        <h2 className="text-4xl font-bold mb-8">Resume</h2>

        <a
          href="/resume.pdf"
          target="_blank"
          className="border border-white px-8 py-4 inline-block hover:bg-white hover:text-black transition"
        >
          VIEW RESUME
        </a>
      </section>

      {/* CONTACT */}
      <section className="px-6 md:px-20 py-32 text-center">
        <h2 className="text-4xl font-bold">Contact</h2>
        <p className="mt-6 text-gray-400">palashpatel9977@gmail.com</p>
        <p className="text-gray-500 mt-2">+91 7746924999</p>
      </section>

    </div>
  );
}
