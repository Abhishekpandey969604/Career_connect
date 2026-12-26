
import React from "react";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "./ui/carousel";

import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";
import {
    Code2,
    Server,
    BrainCircuit,
    Palette,
    Layers3,
    ArrowUpRight,
} from "lucide-react";

const categories = [
    {
        name: "Frontend Developer",
        icon: Code2,
        description: "Build beautiful user interfaces",
        color: "from-blue-500 to-cyan-400",
        shadow: "shadow-blue-500/20",
    },
    {
        name: "Backend Developer",
        icon: Server,
        description: "Power apps behind the scenes",
        color: "from-violet-500 to-purple-400",
        shadow: "shadow-violet-500/20",
    },
    {
        name: "Data Science",
        icon: BrainCircuit,
        description: "Turn data into insights",
        color: "from-emerald-500 to-teal-400",
        shadow: "shadow-emerald-500/20",
    },
    {
        name: "Graphic Designer",
        icon: Palette,
        description: "Create stunning visual designs",
        color: "from-pink-500 to-rose-400",
        shadow: "shadow-pink-500/20",
    },
    {
        name: "FullStack Developer",
        icon: Layers3,
        description: "Build complete web solutions",
        color: "from-orange-500 to-amber-400",
        shadow: "shadow-orange-500/20",
    },
];

const CategoryCarousel = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = (query) => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    };

    return (
        <section className="relative overflow-hidden py-10 sm:py-12">
            {/* Background decoration */}
            <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 animate-pulse rounded-full bg-purple-400/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 animate-pulse rounded-full bg-indigo-400/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
                {/* Heading */}
                <div className="mb-10 text-center sm:mb-14">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-[#6A38C2]">
                        Explore Opportunities
                    </div>

                    <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                        Explore By{" "}
                        <span className="bg-gradient-to-r from-[#6A38C2] via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                            Category
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
                        Discover exciting opportunities, find your perfect role,
                        and take the next step in your career.
                    </p>
                </div>

                {/* Category cards */}
                <Carousel
                    opts={{ align: "start", loop: true }}
                    className="mx-auto w-full max-w-6xl px-1"
                >
                    <CarouselContent className="-ml-4 py-5">
                        {categories.map((cat, index) => {
                            const Icon = cat.icon;

                            return (
                                <CarouselItem
                                    key={cat.name}
                                    className="basis-[85%] pl-4 sm:basis-1/2 lg:basis-1/3"
                                >
                                    <button
                                        type="button"
                                        onClick={() => searchJobHandler(cat.name)}
                                        aria-label={`Find ${cat.name} jobs`}
                                        style={{ animationDelay: `${index * 100}ms` }}
                                        className={`group relative flex h-full min-h-[210px] w-full animate-[fadeInUp_0.6s_ease-out_both] flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-5 text-left shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-purple-300 hover:shadow-xl ${cat.shadow} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A38C2] focus-visible:ring-offset-2 sm:p-6`}
                                    >
                                        {/* Decorative circle */}
                                        <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-purple-50 transition-transform duration-500 group-hover:scale-[1.8]" />

                                        <div className="relative flex items-start justify-between">
                                            <div
                                                className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${cat.color} text-white shadow-lg ${cat.shadow} transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                                            >
                                                <Icon size={27} strokeWidth={1.8} />
                                            </div>

                                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-100 bg-white text-gray-400 transition-all duration-300 group-hover:border-[#6A38C2] group-hover:bg-[#6A38C2] group-hover:text-white">
                                                <ArrowUpRight
                                                    size={18}
                                                    className="transition-transform duration-300 group-hover:rotate-45"
                                                />
                                            </span>
                                        </div>

                                        <div className="relative mt-6">
                                            <h3 className="text-base font-bold text-gray-800 transition-colors duration-300 group-hover:text-[#6A38C2] sm:text-lg">
                                                {cat.name}
                                            </h3>

                                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                                {cat.description}
                                            </p>
                                        </div>

                                        <div className="relative mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-[#6A38C2]">
                                            Explore jobs
                                            <ArrowUpRight
                                                size={16}
                                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                            />
                                        </div>
                                    </button>
                                </CarouselItem>
                            );
                        })}
                    </CarouselContent>

                    <CarouselPrevious className="hidden border-purple-200 text-[#6A38C2] transition-colors hover:bg-purple-50 sm:flex" />
                    <CarouselNext className="hidden border-purple-200 text-[#6A38C2] transition-colors hover:bg-purple-50 sm:flex" />
                </Carousel>

                <p className="mt-5 text-center text-xs text-gray-400">
                    Choose a category to explore relevant job opportunities
                </p>
            </div>

            {/* Entry animation */}
            <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-\\[fadeInUp_0\\.6s_ease-out_both\\],
          .animate-pulse {
            animation: none !important;
          }

          .group {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
        </section>
    );
};

export default CategoryCarousel;
