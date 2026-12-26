
import React from "react";
import { Link } from "react-router-dom";
import {
    BriefcaseBusiness,
    ArrowUpRight,
    Heart,
} from "lucide-react";

const Footer = () => {
    return (
        <footer className="relative mt-16 overflow-hidden border-t border-purple-100 bg-gradient-to-br from-white via-purple-50/60 to-indigo-50/60">
            {/* Background decoration */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-300/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-indigo-300/20 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-5 pb-6 pt-12 sm:px-8 sm:pt-16">
                {/* Top CTA */}
                <div className="mb-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-purple-100 bg-white/80 p-6 shadow-sm backdrop-blur-xl sm:flex-row sm:items-center sm:p-8">
                    <div>
                        <span className="text-sm font-semibold text-[#6A38C2]">
                            YOUR NEXT CHAPTER STARTS HERE
                        </span>

                        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                            Ready to find your{" "}
                            <span className="bg-gradient-to-r from-[#6A38C2] to-purple-400 bg-clip-text text-transparent">
                                dream job?
                            </span>
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Explore opportunities and take the next step in your career.
                        </p>
                    </div>

                    <Link
                        to="/browse"
                        className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#6A38C2] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-300/30 transition-all duration-300 hover:-translate-y-1 hover:bg-[#5426a5] hover:shadow-xl"
                    >
                        Explore Jobs
                        <ArrowUpRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </Link>
                </div>

                {/* Main footer */}
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div>
                        <Link to="/" className="group inline-flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#6A38C2] to-purple-400 text-white shadow-md shadow-purple-200 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                                <BriefcaseBusiness size={23} />
                            </span>

                            <span className="text-xl font-extrabold text-gray-900">
                                Job<span className="text-[#6A38C2]">Portal</span>
                            </span>
                        </Link>

                        <p className="mt-4 max-w-xs text-sm leading-7 text-gray-500">
                            Connecting talent with opportunity. Discover jobs, explore
                            careers, and build a future you love.
                        </p>

                        <Link
                            to="/jobs"
                            className="mt-4 inline-flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-[#6A38C2]"
                        >
                            <BriefcaseBusiness size={16} className="text-[#6A38C2]" />
                            Explore open roles
                        </Link>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-gray-900">
                            Quick Links
                        </h3>

                        <ul className="space-y-3">
                            {[
                                { label: "Home", to: "/" },
                                { label: "Browse Jobs", to: "/browse" },
                                { label: "My Profile", to: "/profile" },
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link
                                        to={item.to}
                                        className="group inline-flex items-center gap-1 text-sm text-gray-500 transition-all duration-200 hover:translate-x-1 hover:text-[#6A38C2]"
                                    >
                                        {item.label}
                                        <ArrowUpRight
                                            size={13}
                                            className="opacity-0 transition-opacity group-hover:opacity-100"
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* For job seekers */}
                    <div>
                        <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-gray-900">
                            For Job Seekers
                        </h3>

                        <ul className="space-y-3">
                            {[
                                "Latest Opportunities",
                                "Career Growth",
                                "Find Your Dream Job",
                            ].map((label) => (
                                <li key={label}>
                                    <Link
                                        to="/browse"
                                        className="group inline-flex items-center gap-1 text-sm text-gray-500 transition-all duration-200 hover:translate-x-1 hover:text-[#6A38C2]"
                                    >
                                        {label}
                                        <ArrowUpRight
                                            size={13}
                                            className="opacity-0 transition-opacity group-hover:opacity-100"
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Get started */}
                    <div>
                        <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-gray-900">
                            Get started
                        </h3>

                        <p className="mb-5 text-sm leading-6 text-gray-500">
                            Create your profile and keep your next career move within reach.
                        </p>

                        <Link
                            to="/signup"
                            className="inline-flex items-center gap-2 rounded-full bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-800"
                        >
                            Create an account <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="my-9 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />

                <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
                    <p className="text-xs text-gray-500 sm:text-sm">
                        © {new Date().getFullYear()} LatestJobs. All rights reserved.
                    </p>

                    <p className="inline-flex items-center gap-1.5 text-xs text-gray-500 sm:text-sm">
                        Made with
                        <Heart size={14} className="fill-red-500 text-red-500" />
                        for your career journey
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
