"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  ExternalLink,
  ChevronRight,
} from "lucide-react";

// ──────────────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────────────
type NavItem =
  | {
      name: string;
      href: string;
      external?: boolean;
    }
  | {
      name: string;
      hasDropdown: true;
      dropdownItems: DropdownItem[];
    };

type DropdownItem =
  | { name: string; href: string }
  | {
      name: string;
      subItems: (SubItem | NestedItem)[];
    };

type SubItem = { name: string; href: string };
type NestedItem = { name: string; batches: { name: string; href: string }[] };

// ──────────────────────────────────────────────────────────────
// Component
// ──────────────────────────────────────────────────────────────
export default function HomeNavbar() {
  const pathname = usePathname();

  // Mobile menu
  const [mobileOpen, setMobileOpen] = useState(false);

  // Desktop hover states
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [openNested, setOpenNested] = useState<string | null>(null);

  // Mobile accordion states
  const [mobileMain, setMobileMain] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const [mobileNested, setMobileNested] = useState<string | null>(null);

  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    {
      name: "People",
      hasDropdown: true,
      dropdownItems: [
        { name: "Faculty", href: "/people/faculty" },
        { name: "Staff", href: "/people/staff" },
        { name: "Former Faculty", href: "/people/former-faculty" },
        {
          name: "BTech Students",
          subItems: [
            { name: "2025", href: "/people/btech-students/2025" },
            { name: "2024", href: "/people/btech-students/2024" },
            { name: "2023", href: "/people/btech-students/2023" },
            { name: "2022", href: "/people/btech-students/2022" },
          ],
        },
        {
          name: "MTech Students",
          subItems: [
            { name: "2025", href: "/people/mtech-students/2025" },
            { name: "2024", href: "/people/mtech-students/2024" },
          ],
        },
        { name: "MS Students", href: "/people/ms-students" },
        { name: "PhD Students", href: "/people/phd-students" },
        {
          name: "Alumni",
          subItems: [
            {
              name: "BTech",
              batches: [
                { name: "2009-13", href: "/people/alumni/btech/2009-13" },
                { name: "2010-14", href: "/people/alumni/btech/2010-14" },
                { name: "2011-15", href: "/people/alumni/btech/2011-15" },
                { name: "2012-16", href: "/people/alumni/btech/2012-16" },
                { name: "2013-17", href: "/people/alumni/btech/2013-17" },
                { name: "2014-18", href: "/people/alumni/btech/2014-18" },
                { name: "2015-19", href: "/people/alumni/btech/2015-19" },
                { name: "2016-20", href: "/people/alumni/btech/2016-20" },
                { name: "2017-21", href: "/people/alumni/btech/2017-21" },
                { name: "2018-22", href: "/people/alumni/btech/2018-22" },
                { name: "2019-23", href: "/people/alumni/btech/2019-23" },
                { name: "2020-24", href: "/people/alumni/btech/2020-24" },
                { name: "2021-25", href: "/people/alumni/btech/2021-25" },
              ],
            },
            {
              name: "MTech",
              batches: [{ name: "2023-25", href: "/people/alumni/mtech" }],
            },
            { name: "MS", href: "/people/alumni/ms" },
            { name: "PhD", href: "/people/alumni/phd" },
          ],
        },
      ],
    },
    {
      name: "Research",
      hasDropdown: true,
      dropdownItems: [
        { name: "Areas", href: "/research/areas" },
        {
          name: "Sponsored Projects",
          subItems: [
            { name: "Research Projects", href: "/research/sponsored-projects/research" },
            { name: "GIAN Projects", href: "/research/sponsored-projects/gian" },
            { name: "Fellowships", href: "/research/sponsored-projects/fellowships" },
          ],
        },
        {
          name: "Publications",
          subItems: [
            { name: "Journal", href: "/research/publications/journal" },
            { name: "Conference", href: "/research/publications/conference" },
            { name: "Patent", href: "/research/publications/patent" },
            { name: "Books", href: "/research/publications/books" },
            { name: "Book Chapter", href: "/research/publications/book-chapter" },
          ],
        },
      ],
    },
    {
      name: "Teaching",
      hasDropdown: true,
      dropdownItems: [
        { name: "Courses", href: "/teaching/courses" },
        { name: "Moodle Login", href: "https://lms.iiti.ac.in/" },
      ],
    },
    {
      name: "Programs",
      hasDropdown: true,
      dropdownItems: [
        { name: "BTech", href: "/programs/btech" },
        { name: "MTech", href: "/programs/mtech" },
        { name: "MS (Research)", href: "/programs/ms" },
        { name: "PhD", href: "/programs/phd" },
      ],
    },
    {
      name: "About us",
      hasDropdown: true,
      dropdownItems: [
        { name: "Department", href: "/about/department" },
        { name: "Administration", href: "/about/administration" },
        { name: "Facilities", href: "/about/facilities" },
        { name: "Achievements", href: "/about/achievements" },
        { name: "Contact us", href: "/about/contact" },
        { name: "About Indore", href: "/about/indore" },
      ],
    },
    {
      name: "Join Us",
      hasDropdown: true,
      dropdownItems: [
        { name: "Faculty Positions", href: "/join/faculty" },
        { name: "BTech Admissions", href: "/join/btech" },
        { name: "MTech Admissions", href: "/join/mtech" },
        { name: "MS Admissions", href: "/join/ms" },
        { name: "PhD Admissions", href: "/join/phd" },
        { name: "Internships", href: "/join/interns" },
      ],
    },
    { name: "Seminar & Outreach", href: "https://events.cse.iiti.ac.in/", external: true },
    { name: "How to reach", href: "/contact" },
  ];

  return (
    <>
      {/* Hero Header */}
      <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 25px 25px, rgba(255,255,255,0.08) 2%, transparent 0%), radial-gradient(circle at 75px 75px, rgba(255,255,255,0.08) 2%, transparent 0%)`,
              backgroundSize: "100px 100px",
            }}
          />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-20 pt-10 md:pt-16">
          <div className="max-w-7xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="w-[clamp(96px,12vw,220px)]">
                <Image
                  src="/png/cselogo.png"
                  alt="CSE Department Logo"
                  width={1200}
                  height={1200}
                  className="w-full h-auto object-contain animate-float-slow"
                  priority
                />
              </div>
            </div>

            <div className="inline-flex items-center px-5 py-2 bg-blue-600/10 rounded-full border border-blue-500/30 mb-4">
              <span className="text-xs sm:text-sm font-semibold text-blue-200 tracking-wide uppercase">
                DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING
              </span>
            </div>

            <h2 className="text-lg md:text-xl text-blue-100 font-medium">
              भारतीय प्रौद्योगिकी संस्थान इंदौर • Indian Institute of Technology Indore
            </h2>
          </div>
        </div>

        <style jsx>{`
          @keyframes floatSlow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          .animate-float-slow { animation: floatSlow 6s ease-in-out infinite; }
        `}</style>
      </header>

      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-900/95 via-blue-800/95 to-blue-900/95 backdrop-blur-lg shadow-xl">
        <div className="w-full px-4 lg:px-8 xl:px-12 2xl:px-20">
          {/* Desktop */}
          <div className="hidden lg:flex items-center justify-between">
            <div className="flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="relative group"
                  onMouseEnter={() => "hasDropdown" in item && setOpenDropdown(item.name)}
                  onMouseLeave={() => {
                    setOpenDropdown(null);
                    setOpenSub(null);
                    setOpenNested(null);
                  }}
                >
                  {"href" in item ? (
                    <Link
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className={`px-5 py-5 text-white/90 hover:text-white font-medium transition flex items-center gap-1 ${
                        pathname === item.href ? "text-white font-bold" : ""
                      }`}
                    >
                      {item.name}
                      {item.external && <ExternalLink size={14} className="opacity-60" />}
                    </Link>
                  ) : (
                    <button className="px-5 py-5 text-white/90 hover:text-white font-medium flex items-center gap-1">
                      {item.name}
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${openDropdown === item.name ? "rotate-180" : ""}`}
                      />
                    </button>
                  )}

                  {/* Active underline */}
                  <div
                    className={`absolute bottom-0 left-5 right-5 h-0.5 bg-cyan-400 transition-transform origin-left duration-300 ${
                      openDropdown === item.name ? "scale-x-100" : "scale-x-0"
                    }`}
                  />

                  {/* Dropdown Panel */}
                  {"hasDropdown" in item && openDropdown === item.name && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200/50 z-50">
                      <div className="py-2">
                        {item.dropdownItems.map((d) => (
                          <div
                            key={d.name}
                            className="relative"
                            onMouseEnter={() => "subItems" in d && setOpenSub(d.name)}
                            onMouseLeave={() => {
                              setOpenSub(null);
                              setOpenNested(null);
                            }}
                          >
                            {"href" in d ? (
                              <Link
                                href={d.href}
                                className="block px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium transition"
                              >
                                <div className="flex items-center justify-between">
                                  <span>{d.name}</span>
                                </div>
                              </Link>
                            ) : (
                              <div className="px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium flex items-center justify-between cursor-default">
                                {d.name}
                                <ChevronRight size={16} />
                              </div>
                            )}

                            {/* Sub-menu (flyout) */}
                            {"subItems" in d && openSub === d.name && (
                              <div className="absolute left-full top-0 ml-1 w-64 bg-white rounded-xl shadow-2xl border border-gray-200/50">
                                <div className="py-2">
                                  {d.subItems.map((sub) => (
                                    <div
                                      key={sub.name}
                                      className="relative"
                                      onMouseEnter={() => "batches" in sub && setOpenNested(sub.name)}
                                      onMouseLeave={() => setOpenNested(null)}
                                    >
                                      {"href" in sub ? (
                                        <Link
                                          href={sub.href}
                                          className="block px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
                                        >
                                          {sub.name}
                                        </Link>
                                      ) : (
                                        <div className="px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium flex items-center justify-between">
                                          {sub.name}
                                          <ChevronRight size={14} />
                                        </div>
                                      )}

                                      {/* Batch Grid */}
                                      {"batches" in sub && openNested === sub.name && (
                                        <div className="absolute left-full top-0 ml-1 w-96 bg-white rounded-xl shadow-2xl border border-gray-200/50 p-5 max-h-96 overflow-y-auto">
                                          <div className="grid grid-cols-3 gap-3">
                                            {sub.batches.map((b) => (
                                              <Link
                                                key={b.name}
                                                href={b.href}
                                                className="px-4 py-2 bg-gray-50 hover:bg-blue-100 rounded-lg text-center text-sm font-medium transition"
                                              >
                                                {b.name}
                                              </Link>
                                            ))}
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Search Icon */}
            <button className="p-3 rounded-lg hover:bg-white/10 transition" aria-label="Search">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Mobile Header */}
          <div className="lg:hidden flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <a href="https://www.iiti.ac.in/" target="_blank" rel="noopener noreferrer">
                <div className="bg-white rounded-lg p-1">
                  <Image src="/png/iitlogo.png" alt="IIT Indore" width={32} height={32} className="w-8 h-8 object-contain" />
                </div>
              </a>
              <span className="font-bold text-white">CSE IITI</span>
            </div>

            <div className="flex items-center gap-3">
              <button className="p-2 rounded-xl hover:bg-white/10 text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-xl hover:bg-white/10 text-white">
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
            <div className="relative ml-auto w-80 max-w-full bg-blue-900/98 backdrop-blur-lg h-full overflow-y-auto">
              <div className="p-5 space-y-1">
                {navItems.map((item) => (
                  <div key={item.name}>
                    {"href" in item ? (
                      <Link
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        onClick={() => setMobileOpen(false)}
                        className="block px-4 py-3 text-white hover:bg-white/10 rounded-lg font-medium"
                      >
                        {item.name}
                        {item.external && <ExternalLink size={14} className="inline ml-2 opacity-60" />}
                      </Link>
                    ) : (
                      <>
                        <button
                          onClick={() => setMobileMain(mobileMain === item.name ? null : item.name)}
                          className="w-full flex items-center justify-between px-4 py-3 text-white hover:bg-white/10 rounded-lg font-medium"
                        >
                          {item.name}
                          <ChevronDown
                            size={16}
                            className={`transition-transform ${mobileMain === item.name ? "rotate-180" : ""}`}
                          />
                        </button>

                        {mobileMain === item.name && (
                          <div className="pl-6 mt-2 space-y-3 border-l-2 border-blue-600">
                            {item.dropdownItems.map((d) => (
                              <div key={d.name}>
                                {"href" in d ? (
                                  <Link
                                    href={d.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block py-2 text-white/80 hover:text-white"
                                  >
                                    {d.name}
                                  </Link>
                                ) : (
                                  <>
                                    <button
                                      onClick={() => setMobileSub(mobileSub === d.name ? null : d.name)}
                                      className="w-full text-left py-2 text-white/80 hover:text-white flex items-center justify-between"
                                    >
                                      {d.name}
                                      <ChevronDown
                                        size={14}
                                        className={`transition-transform ${mobileSub === d.name ? "rotate-180" : ""}`}
                                      />
                                    </button>

                                    {mobileSub === d.name && (
                                      <div className="pl-6 mt-2 space-y-3">
                                        {d.subItems.map((sub) => (
                                          <div key={sub.name}>
                                            {"href" in sub ? (
                                              <Link
                                                href={sub.href}
                                                onClick={() => setMobileOpen(false)}
                                                className="block py-2 text-white/70 hover:text-white text-sm"
                                              >
                                                {sub.name}
                                              </Link>
                                            ) : (
                                              <>
                                                <button
                                                  onClick={() => setMobileNested(mobileNested === sub.name ? null : sub.name)}
                                                  className="w-full text-left py-2 text-white/80 hover:text-white text-sm flex items-center justify-between"
                                                >
                                                  {sub.name}
                                                  <ChevronDown size={12} className={`transition-transform ${mobileNested === sub.name ? "rotate-180" : ""}`} />
                                                </button>

                                                {mobileNested === sub.name && (
                                                  <div className="pl-4 mt-3 grid grid-cols-2 gap-2">
                                                    {sub.batches.map((b) => (
                                                      <Link
                                                        key={b.name}
                                                        href={b.href}
                                                        onClick={() => setMobileOpen(false)}
                                                        className="px-3 py-2 bg-white/10 hover:bg-white/20 rounded text-center text-xs font-medium"
                                                      >
                                                        {b.name}
                                                      </Link>
                                                    ))}
                                                  </div>
                                                )}
                                              </>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>

              <div className="border-t border-blue-700 p-5">
                <a
                  href="https://www.iiti.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 text-white/80 hover:bg-white/10 rounded-lg"
                >
                  <ExternalLink size={14} />
                  <span>IIT Indore</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}