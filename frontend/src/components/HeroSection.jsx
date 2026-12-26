
import { useState } from "react";
import { Button } from "./ui/button";
import {
    Search,
    ArrowRight,
    BriefcaseBusiness,
    Code2,
    Rocket,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const searchJobHandler = (e) => {
        e.preventDefault();
        dispatch(setSearchedQuery(query.trim()));
        navigate("/browse");
    };

    return (
        <section className="relative isolate overflow-hidden bg-gradient-to-b from-purple-50/80 via-white to-white px-4 pb-10 pt-14 sm:pb-14 sm:pt-20">
            {/* Animated background */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -left-32 top-0 h-72 w-72 animate-[pulse_7s_ease-in-out_infinite] rounded-full bg-purple-300/20 blur-3xl" />
                <div className="absolute -right-24 top-20 h-80 w-80 animate-[pulse_9s_ease-in-out_infinite] rounded-full bg-indigo-300/20 blur-3xl" />
                <div className="absolute bottom-0 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-fuchsia-200/20 blur-3xl" />

                <div className="absolute inset-0 bg-[radial-gradient(#6A38C2_0.7px,transparent_0.7px)] [background-size:24px_24px] opacity-[0.07]" />
            </div>

            <div className="mx-auto max-w-5xl text-center">
                {/* Badge */}
                <div className="hero-enter mb-7 inline-flex items-center gap-2 rounded-full border border-purple-200/80 bg-white/80 px-4 py-2 text-xs font-semibold text-[#6A38C2] shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-200/40 sm:text-sm">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-60" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#6A38C2]" />
                    </span>
                    Your next opportunity starts here
                    <ArrowRight size={14} />
                </div>

                {/* Main heading */}
                <h1 className="hero-enter text-4xl font-black leading-[1.15] tracking-tight text-neutral-900 [animation-delay:100ms] sm:text-6xl lg:text-7xl">
                    Discover, Connect
                    <br />
                    <span className="mt-2 inline-block"> & Unlock Your </span>
                    <br className="hidden sm:block" />
                    <span className="hero-gradient relative inline-block bg-gradient-to-r from-[#6A38C2] via-[#A855F7] to-[#6A38C2] bg-[length:200%_auto] bg-clip-text text-transparent">
                        Dream Job
                    </span>
                </h1>

                {/* Subtitle */}
                <p className="hero-enter mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-600 [animation-delay:200ms] sm:text-lg sm:leading-8">
                    Your next opportunity is just one search away. Explore exciting
                    careers, connect with top companies, and take the next step
                    towards your future.
                </p>

                {/* Search form */}
                <form
                    onSubmit={searchJobHandler}
                    className="hero-enter mx-auto mt-9 flex w-full max-w-2xl items-center gap-2 rounded-2xl border border-purple-100 bg-white/90 p-2 shadow-[0_12px_45px_rgba(106,56,194,0.10)] backdrop-blur-xl transition-all duration-300 focus-within:border-[#6A38C2] focus-within:shadow-[0_12px_45px_rgba(106,56,194,0.18)] [animation-delay:300ms] sm:rounded-full sm:p-2.5"
                >
                    <Search
                        className="ml-2 shrink-0 text-[#6A38C2] sm:ml-4"
                        size={22}
                    />

                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Title, skill, or company..."
                        aria-label="Search jobs"
                        className="min-w-0 flex-1 bg-transparent px-1 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 sm:text-base"
                    />

                    <Button
                        type="submit"
                        className="group flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#6A38C2] px-4 py-3 font-semibold text-white shadow-md shadow-purple-300/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5426a5] hover:shadow-lg sm:rounded-full sm:px-6"
                    >
                        <span>Search</span>
                        <ArrowRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Button>
                </form>

                {/* Feature highlights */}
                <div className="hero-enter mt-8 flex flex-wrap items-center justify-center gap-3 text-xs text-gray-500 [animation-delay:400ms] sm:gap-5 sm:text-sm">
                    <span className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-white/70 px-3 py-2 shadow-sm">
                        <BriefcaseBusiness size={16} className="text-[#6A38C2]" />
                        Explore opportunities
                    </span>

                    <span className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-white/70 px-3 py-2 shadow-sm">
                        <Code2 size={16} className="text-[#6A38C2]" />
                        Tech &amp; non-tech jobs
                    </span>

                    <span className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-white/70 px-3 py-2 shadow-sm">
                        <Rocket size={16} className="text-[#6A38C2]" />
                        Build your future
                    </span>
                </div>
            </div>

            {/* Local animation styles */}
            <style>{`
        .hero-enter {
          animation: heroEnter 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
        }

        .hero-gradient {
          animation: gradientFlow 5s ease-in-out infinite;
          filter: drop-shadow(0 5px 18px rgba(106, 56, 194, 0.12));
        }

        @keyframes heroEnter {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes gradientFlow {
          0%, 100% { background-position: 0% center; }
          50% { background-position: 100% center; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-enter,
          .hero-gradient {
            animation: none !important;
          }
        }
      `}</style>
        </section>
    );
};

export default HeroSection;
