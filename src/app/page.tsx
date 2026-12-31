"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  MoveRight,
  X,
} from "lucide-react";
import About from "../components/About";
import Image from "next/image";
import Expertise from "../components/expertise";
import Journey from "../components/journey";
import Research from "../components/Research";
import Contact from "../components/contact";
import AcademicHighlights from "./components/AcademicHighlights";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Expertise", href: "#expertise" },
    { name: "Research", href: "#research" },
    { name: "Presentations", href: "#presentations" },
  ];

  return (
    <nav className="navbar">
      <div className="container nav-content">

        <a
          href="#home"
          className="logo"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="logo-main">DR. PRAGATI</span>
          <span className="logo-sub">GAKHER PARASHAR</span>
        </a>

        <div className="nav-links">
          {links.map((link) => (
            <a key={link.name} href={link.href}>
              {link.name}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-contact">
          Let's Connect
          <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          className="mobile-menu"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>

      <div
        className={`mobile-nav${isMenuOpen ? " is-open" : ""}`}
        id="mobile-navigation"
      >
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <a
          href="#contact"
          className="mobile-nav-contact"
          onClick={() => setIsMenuOpen(false)}
        >
          Let&apos;s Connect
          <ArrowUpRight size={16} />
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="container hero-grid">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="eyebrow">
            <span className="eyebrow-line" />
            VASCULAR & INTERVENTIONAL RADIOLOGY
            <span className="eyebrow-line" />
          </div>

          <h1>
            Dr. Pragati
            <br />
            Gakher <span>Parashar</span>
          </h1>

          <h2>Gold Medalist</h2>

          <p className="designation">
            Assistant Professor
            <span>|</span>
            Interventional Radiologist
          </p>

          <p className="hero-description">
            Advancing precision through image-guided medicine.
            Exploring the possibilities of minimally invasive
            procedures through clinical expertise and medical education.
          </p>

          <div className="hero-buttons">

            <a href="#about" className="primary-btn">
              Explore Profile
              <MoveRight size={18} />
            </a>

            <a href="#research" className="secondary-btn">
              Academic Profile
            </a>

          </div>

          <div className="credentials">
            MBBS <span>•</span>
            MD Radiodiagnosis <span>•</span>
            Fellowship in Vascular and Interventional Radiology
          </div>

        </motion.div>

        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

         <div className="hero-image">
            <Image
                src="/images/pragati-portrait.webp.jpeg"
                alt="Dr. Pragati Gakher Parashar"
                fill
                preload
                className="doctor-portrait"
            />
        </div>

          <div className="image-caption">
            <span>01 / PROFESSIONAL PROFILE</span>
            <span>JAIPUR, INDIA</span>
          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Expertise />
      <Journey />
      <AcademicHighlights />
      <Research />
      <Contact />
    </main>
  );
}
