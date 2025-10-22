import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Dashboard', href: dashboard().url },
];

function HomeContent() {
  return (
    <div className="flex flex-col items-start space-y-4">
      <div className="flex items-center space-x-4">
        <div className="w-[3px] h-15 bg-gray-500"></div>
        <div>
          <h1 className="text-4xl font-semibold text-white">Muhammad Irsyad Mubarok</h1>
          <p className="text-xl text-gray-400">Web designer | Web development</p>
        </div>
      </div>
      <button className="ms-4 border border-[#b87333] text-white rounded-full px-8 py-2 hover:bg-[#b87333] hover:text-white transition-all">
        Contact
      </button>
    </div>
  );
}

function ProjectContent() {
  const projects = [
    {
      title: "BacaBuku App",
      description:
        "Aplikasi pembaca buku digital berbasis React Native dan Firebase. Didesain untuk membantu siswa mengakses buku pelajaran secara online dan offline.",
      tech: ["React Native", "Firebase", "Expo"],
      image: "/.png",
    },
    {
      title: "Sistem Kasir POS",
      description:
        "Aplikasi Point of Sale berbasis web menggunakan React dan Laravel. Memiliki fitur checkout tunai/non-tunai, pengelolaan stok, dan laporan transaksi.",
      tech: ["React", "Laravel", "Tailwind"],
      image: "/.png",
    },
    {
      title: "Portfolio Website",
      description:
        "Website pribadi dengan tema gelap modern untuk menampilkan profil dan proyek-proyek yang telah saya buat.",
      tech: ["React", "TailwindCSS"],
      image: "/.png",
    },
  ];

  return (
    <div className="w-full px-8 py-12 bg-transparent text-white rounded-2xl shadow-lg">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-[3px] h-16 bg-blue-500"></div>
        <h1 className="text-4xl font-semibold tracking-wide">Projects</h1>
      </div>

      {/* Projects List */}
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-[#262626] rounded-2xl shadow-md hover:shadow-blue-600/50 transition-all duration-300 overflow-hidden"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover opacity-90 hover:opacity-100 transition-all duration-300"
            />
            <div className="p-5 space-y-3">
              <h2 className="text-xl font-semibold text-blue-400">
                {project.title}
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


function AboutContent() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center w-full px-8 py-12 bg-transparent text-white rounded-2xl shadow-lg">
      {/* Left Side (Text Content) */}
      <div className="w-full md:w-1/2 space-y-6">
        <div className="flex items-center space-x-4">
          <div className="w-[3px] h-16 bg-green-500"></div>
          <h1 className="text-4xl font-semibold tracking-wide">About</h1>
        </div>

        <div className="space-y-3">
          <p className="text-gray-400 text-sm md:text-base">
            irsyadjoe1@gmail.com
          </p>
          <p className="text-gray-300 leading-relaxed text-justify">
           Saya adalah pelajar SMK dengan jurusan <span className="text-green-400 font-medium">Rekayasa Perangkat Lunak (RPL)</span>.
            Saya memiliki minat besar dalam dunia pemrograman dan pengembangan aplikasi.
            Fokus saya saat ini adalah mempelajari teknologi web, mobile, dan membangun
            proyek yang bisa memberikan manfaat nyata bagi banyak orang.
          </p>
        </div>

        <div className="pt-6">
          <p className="text-gray-400 text-sm md:text-base">Tasikmalaya</p>
          <p className="text-gray-500 text-sm">2025</p>
        </div>
      </div>
      
    </div>
  );
}

export default function Dashboard() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('home');

  let ContentComponent;
  if (activeMenu === 'home') ContentComponent = <HomeContent />;
  else if (activeMenu === 'project') ContentComponent = <ProjectContent />;
  else if (activeMenu === 'about') ContentComponent = <AboutContent />;

  return (
    <div className="min-h-screen bg-[#1F1F1F] flex flex-col">
      {/* NAVBAR */}
      <nav className="bg-transparent w-full rounded-xl mx-auto mt-4 relative">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* folio nav */}
            <div className="flex items-center mb-9">
              <a
                href="#"
                className="text-white text-xl hover:text-gray-400 px-3 py-2 rounded-md text-sm font-bold transition duration-300"
              >
                folio
              </a>
            </div>
            {/* menu nav */}
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center mb-9 space-x-8">
                {["home", "project", "about"].map((item) => (
                    <button
                    key={item}
                    onClick={() => setActiveMenu(item)}
                    className={`text-md font-medium transition duration-300 capitalize ${
                        activeMenu === item
                        ? "text-[#b87333] border-b-2 border-[#b87333]"
                        : "text-white hover:text-gray-400"
                    }`}
                    >
                    {item}
                    </button>
                ))}
            </div>
            {/* logo nav */}
            <div className="flex items-center mb-9">
              <img className="rounded-full size-10" src="logo.png" alt="logo" />
            </div>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      {(activeMenu === 'home' || activeMenu === 'project' || activeMenu === 'about') && (
        <div className="flex flex-1 items-center justify-between px-20 w-full">
          {ContentComponent}
          {activeMenu === 'home' && (
            <div className="w-1/2 flex justify-center">
              <img
                src="profile.png"
                alt="profile"
                className="rounded-lg object-cover size-135 mt-3 grayscale transition-all duration-500"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
