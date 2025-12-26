import React from "react";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";

// Premium 3D Icon Components
const RocketIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <defs>
            <linearGradient id="rocketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E40FF" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
            <filter id="rocketShadow">
                <feDropShadow
                    dx="0"
                    dy="2"
                    stdDeviation="3"
                    floodColor="#1E40FF"
                    floodOpacity="0.4"
                />
            </filter>
        </defs>
        <path
            d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z"
            fill="url(#rocketGrad)"
            filter="url(#rocketShadow)"
        />
        <path
            d="M12 10L13 12L15 13L13 14L12 16L11 14L9 13L11 12L12 10Z"
            fill="white"
            opacity="0.9"
        />
        <circle cx="12" cy="10" r="1.5" fill="white" opacity="0.6" />
    </svg>
);

const CalendarIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <defs>
            <linearGradient id="calGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E40FF" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
            <filter id="calShadow">
                <feDropShadow
                    dx="0"
                    dy="2"
                    stdDeviation="3"
                    floodColor="#1E40FF"
                    floodOpacity="0.4"
                />
            </filter>
        </defs>
        <rect
            x="4"
            y="6"
            width="16"
            height="14"
            rx="2"
            fill="url(#calGrad)"
            filter="url(#calShadow)"
        />
        <rect
            x="6"
            y="4"
            width="3"
            height="4"
            rx="1"
            fill="url(#calGrad)"
            opacity="0.8"
        />
        <rect
            x="15"
            y="4"
            width="3"
            height="4"
            rx="1"
            fill="url(#calGrad)"
            opacity="0.8"
        />
        <rect x="8" y="12" width="2.5" height="2.5" rx="0.5" fill="white" />
        <rect x="12" y="12" width="2.5" height="2.5" rx="0.5" fill="white" />
        <rect x="16" y="12" width="2.5" height="2.5" rx="0.5" fill="white" />
        <line
            x1="4"
            y1="10"
            x2="20"
            y2="10"
            stroke="white"
            strokeWidth="1"
            opacity="0.3"
        />
    </svg>
);

const ClockIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <defs>
            <linearGradient id="clockGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E40FF" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
            <filter id="clockShadow">
                <feDropShadow
                    dx="0"
                    dy="2"
                    stdDeviation="3"
                    floodColor="#1E40FF"
                    floodOpacity="0.4"
                />
            </filter>
        </defs>
        <circle
            cx="12"
            cy="12"
            r="9"
            fill="url(#clockGrad)"
            filter="url(#clockShadow)"
        />
        <circle
            cx="12"
            cy="12"
            r="8"
            fill="none"
            stroke="white"
            strokeWidth="1"
            opacity="0.2"
        />
        <line
            x1="12"
            y1="12"
            x2="12"
            y2="8"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
        />
        <line
            x1="12"
            y1="12"
            x2="15"
            y2="12"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="1.5" fill="white" />
    </svg>
);

const LocationIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <defs>
            <linearGradient id="locGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E40FF" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
            <filter id="locShadow">
                <feDropShadow
                    dx="0"
                    dy="2"
                    stdDeviation="3"
                    floodColor="#1E40FF"
                    floodOpacity="0.4"
                />
            </filter>
        </defs>
        <path
            d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z"
            fill="url(#locGrad)"
            filter="url(#locShadow)"
        />
        <circle cx="12" cy="9" r="3.5" fill="white" opacity="0.95" />
        <circle cx="12" cy="9" r="2" fill="url(#locGrad)" opacity="0.8" />
    </svg>
);

const BellIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <defs>
            <linearGradient id="bellGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E40FF" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
            <filter id="bellShadow">
                <feDropShadow
                    dx="0"
                    dy="1"
                    stdDeviation="2"
                    floodColor="#1E40FF"
                    floodOpacity="0.4"
                />
            </filter>
        </defs>
        <path
            d="M18 8A6 6 0 0 0 6 8C6 11.09 4.5 13.5 4.5 13.5H19.5C19.5 13.5 18 11.09 18 8Z"
            fill="url(#bellGrad)"
            filter="url(#bellShadow)"
        />
        <path
            d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21"
            stroke="url(#bellGrad)"
            strokeWidth="2"
            strokeLinecap="round"
        />
        <circle
            cx="18"
            cy="6"
            r="2.5"
            fill="#22C55E"
            filter="url(#bellShadow)"
        />
        <circle cx="18" cy="6" r="1.5" fill="white" opacity="0.8" />
    </svg>
);

const WarningIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <defs>
            <linearGradient id="warnGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="50%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#EF4444" />
            </linearGradient>
            <filter id="warnShadow">
                <feDropShadow
                    dx="0"
                    dy="2"
                    stdDeviation="3"
                    floodColor="#F59E0B"
                    floodOpacity="0.4"
                />
            </filter>
        </defs>
        <path
            d="M12 2L2 22H22L12 2Z"
            fill="url(#warnGrad)"
            filter="url(#warnShadow)"
        />
        <line
            x1="12"
            y1="9"
            x2="12"
            y2="13"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
        />
        <circle cx="12" cy="17" r="1.5" fill="white" />
    </svg>
);

const ArrowRightIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <defs>
            <linearGradient id="arrowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E0E7FF" />
            </linearGradient>
            <filter id="arrowShadow">
                <feDropShadow
                    dx="1"
                    dy="0"
                    stdDeviation="1.5"
                    floodColor="rgba(0,0,0,0.3)"
                />
            </filter>
        </defs>
        <path
            d="M5 12H19M19 12L12 5M19 12L12 19"
            stroke="url(#arrowGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#arrowShadow)"
        />
    </svg>
);

const WhatsAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
            fill="#25D366"
        />
    </svg>
);

export default function HomePage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Navigation */}
            <nav className="w-full border-b border-gray-200 bg-white sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <span className="font-heading text-lg sm:text-xl md:text-2xl font-bold text-[#1E40FF] tracking-tight">
                                Learn2Drop
                            </span>
                        </div>
                        <a
                            href="https://chat.whatsapp.com/Lu0XXapzbtTKBbMdJbvxYp"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2 bg-[#1E40FF] text-white rounded-lg text-xs sm:text-sm md:text-base font-medium hover:bg-[#6366F1] transition-colors inline-block"
                        >
                            <span className="hidden sm:inline">
                                Register Now
                            </span>
                            <span className="sm:hidden">Register</span>
                        </a>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-32">
                <div className="text-center">
                    <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#0F172A] mb-4 sm:mb-6 leading-tight px-2">
                        Start Dropshipping the
                        <br className="hidden sm:block" />
                        <span className="inline-flex items-center justify-center gap-2 flex-wrap">
                            <ContainerTextFlip
                                words={[
                                    "Right Way",
                                    "Smart Way",
                                    "Best Way",
                                    "Proper Way",
                                ]}
                                interval={2500}
                                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
                                animationDuration={600}
                            />
                            <span className="text-[#1E40FF]">in 2026</span>
                        </span>
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
                        Live beginner session. No hype. No shortcuts.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
                        <a
                            href="https://chat.whatsapp.com/Lu0XXapzbtTKBbMdJbvxYp"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 bg-[#1E40FF] text-white rounded-lg font-semibold text-sm sm:text-base md:text-lg hover:bg-[#6366F1] transition-colors text-center inline-block"
                        >
                            Register for Live Session
                        </a>
                        <button className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 bg-white text-[#1E40FF] border-2 border-[#1E40FF] rounded-lg font-semibold text-sm sm:text-base md:text-lg hover:bg-[#F8FAFC] transition-colors">
                            View Course Details
                        </button>
                    </div>
                </div>
            </section>

            {/* Live Session Highlight Section */}
            <section className="bg-[#F8FAFC] py-12 sm:py-16 md:py-20">
                <div className="max-w-5xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
                    {/* Badge */}
                    <div className="text-center mb-6 sm:mb-8">
                        <span className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-[#1E40FF] text-white rounded-lg text-xs sm:text-sm font-semibold">
                            <RocketIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                            Upcoming Live Session
                        </span>
                    </div>

                    {/* Main Content */}
                    <div className="bg-white rounded-lg border border-gray-200 p-6 sm:p-8 md:p-10">
                        {/* Title */}
                        <div className="text-center mb-8 sm:mb-10">
                            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F172A] mb-3 sm:mb-4">
                                How to Start Dropshipping in 2026
                            </h2>
                            <p className="text-base sm:text-lg text-gray-600">
                                A Clear, Beginner-Friendly Roadmap
                            </p>
                        </div>

                        {/* Date, Time, Location */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10">
                            <div className="text-center p-4 sm:p-5 bg-[#F8FAFC] rounded-lg">
                                <div className="flex justify-center mb-3">
                                    <CalendarIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                                </div>
                                <div className="text-xs sm:text-sm text-gray-500 mb-1 font-medium">
                                    Date
                                </div>
                                <div className="text-sm sm:text-base font-semibold text-[#0F172A]">
                                    Sunday, 28 Dec 2025
                                </div>
                            </div>

                            <div className="text-center p-4 sm:p-5 bg-[#F8FAFC] rounded-lg">
                                <div className="flex justify-center mb-3">
                                    <ClockIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                                </div>
                                <div className="text-xs sm:text-sm text-gray-500 mb-1 font-medium">
                                    Time
                                </div>
                                <div className="text-sm sm:text-base font-semibold text-[#0F172A]">
                                    8:00 PM (IST)
                                </div>
                            </div>

                            <div className="text-center p-4 sm:p-5 bg-[#F8FAFC] rounded-lg">
                                <div className="flex justify-center mb-3">
                                    <LocationIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                                </div>
                                <div className="text-xs sm:text-sm text-gray-500 mb-1 font-medium">
                                    Location
                                </div>
                                <div className="text-sm sm:text-base font-semibold text-[#0F172A]">
                                    Live Online
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="bg-[#0F172A] rounded-lg p-5 sm:p-6 md:p-8 mb-8 sm:mb-10">
                            <p className="text-white text-center text-sm sm:text-base md:text-lg leading-relaxed">
                                This live session is designed for{" "}
                                <strong>college students and beginners</strong>{" "}
                                who want to understand dropshipping properly —
                                without confusion, hype, or fake promises.
                            </p>
                        </div>

                        {/* CTA */}
                        <div className="text-center">
                            <a
                                href="https://chat.whatsapp.com/Lu0XXapzbtTKBbMdJbvxYp"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block w-full sm:w-auto px-8 py-3 sm:py-4 bg-[#1E40FF] text-white rounded-lg font-bold text-sm sm:text-base md:text-lg hover:bg-[#6366F1] transition-colors"
                            >
                                Save My Seat
                            </a>
                            <p className="flex items-center justify-center gap-2 text-xs sm:text-sm text-gray-500 mt-4">
                                <BellIcon className="w-4 h-4" />
                                Limited Seats Available
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why This Matters Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4 sm:mb-6 px-2">
                            Why This Session Matters
                        </h2>
                        <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-4 sm:mb-6 md:mb-8 leading-relaxed px-4">
                            Most beginners fail because they start without
                            understanding the basics.
                        </p>
                        <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-8 sm:mb-10 md:mb-12 leading-relaxed px-4">
                            This session helps you avoid costly mistakes and
                            saves time.
                        </p>
                        <div className="bg-[#F8FAFC] rounded-lg p-6 sm:p-8 border-l-4 border-[#1E40FF] mx-4 sm:mx-0">
                            <p className="text-lg sm:text-xl md:text-2xl font-heading font-semibold text-[#0F172A]">
                                Learn once. Start correctly.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* What You'll Learn Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-[#F8FAFC]">
                <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
                    <div className="text-center mb-8 sm:mb-12 md:mb-16">
                        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-3 sm:mb-4 px-2">
                            What You Will Learn
                        </h2>
                        <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                            No hype. No shortcuts. Only clarity.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
                        {[
                            "Is dropshipping still profitable in 2026?",
                            "What has changed in the market",
                            "How beginners should start the right way",
                            "Product research basics (no guessing)",
                            "Store setup overview",
                            "Common beginner mistakes",
                            "A realistic roadmap to your first sale",
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-lg p-4 sm:p-5 md:p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                            >
                                <div className="flex items-start">
                                    <div className="shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-[#1E40FF] rounded-lg flex items-center justify-center text-white text-sm sm:text-base font-bold mr-3 sm:mr-4">
                                        {index + 1}
                                    </div>
                                    <p className="text-sm sm:text-base text-gray-800 font-medium leading-relaxed">
                                        {item}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Who Should Attend Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-8 sm:mb-10 md:mb-12 text-center px-2">
                            Who Should Attend
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10 md:mb-12">
                            {[
                                "College students looking to earn online",
                                "Beginners with zero experience",
                                "People confused by YouTube videos",
                                "Anyone serious about learning online business",
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="bg-[#F8FAFC] rounded-lg p-4 sm:p-5 md:p-6 border border-gray-200"
                                >
                                    <div className="flex items-center">
                                        <div className="w-2 h-2 bg-[#1E40FF] rounded-full mr-3 sm:mr-4 shrink-0"></div>
                                        <p className="text-sm sm:text-base text-gray-800 font-medium">
                                            {item}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-[#0F172A] rounded-lg p-6 sm:p-7 md:p-8 text-center mx-2 sm:mx-0">
                            <p className="flex flex-col sm:flex-row items-center justify-center gap-2 text-white text-base sm:text-lg md:text-xl font-semibold">
                                <WarningIcon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                                <span>
                                    Not for people looking for instant money.
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Learn2Drop Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-[#F8FAFC]">
                <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-12 md:mb-16">
                        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4 sm:mb-6 px-2">
                            About Learn2Drop
                        </h2>
                        <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-3 sm:mb-4 leading-relaxed px-4">
                            Learn2Drop is an online learning platform focused on{" "}
                            <strong>practical, income-based skills</strong> for
                            students and beginners.
                        </p>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-3 sm:mb-4 px-4">
                            We don't teach theory for certificates.
                        </p>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 font-semibold px-4">
                            We teach skills that work in the real world.
                        </p>
                    </div>

                    <div className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 lg:p-12 shadow-lg border border-gray-200 max-w-3xl mx-2 sm:mx-auto">
                        <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#0F172A] mb-4 sm:mb-6 text-center">
                            Our Mission
                        </h3>
                        <p className="text-sm sm:text-base md:text-lg text-gray-700 text-center leading-relaxed mb-4 px-2">
                            To help students learn{" "}
                            <strong>trending, real-world skills</strong> and
                            turn them into income streams.
                        </p>
                        <div className="text-center space-y-2 mt-6 sm:mt-8">
                            <p className="text-sm sm:text-base text-gray-600">
                                No false promises.
                            </p>
                            <p className="text-sm sm:text-base text-gray-600">
                                No unnecessary theory.
                            </p>
                            <p className="text-sm sm:text-base text-gray-800 font-semibold">
                                Only proven methods.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Courses Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
                    <div className="text-center mb-8 sm:mb-12 md:mb-16">
                        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-3 sm:mb-4 px-2">
                            Courses We Offer
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 md:gap-8 max-w-5xl mx-auto">
                        {/* Dropshipping Course */}
                        <div className="bg-[#F8FAFC] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 border border-gray-200">
                            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0F172A] mb-3 sm:mb-4">
                                1. Dropshipping (Beginner to Practical)
                            </h3>
                            <p className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6">
                                Learn how to build an online store and sell
                                products without holding inventory.
                            </p>
                            <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                                <p className="font-semibold text-sm sm:text-base text-[#0F172A] mb-2 sm:mb-3">
                                    You'll learn:
                                </p>
                                {[
                                    "How dropshipping actually works in 2026",
                                    "Product research that makes sense",
                                    "Store setup basics",
                                    "Payment flow and order handling",
                                    "Common mistakes that destroy beginners",
                                    "How to scale slowly and safely",
                                ].map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start"
                                    >
                                        <div className="w-1.5 h-1.5 bg-[#1E40FF] rounded-full mt-2 mr-2 sm:mr-3 shrink-0"></div>
                                        <p className="text-xs sm:text-sm text-gray-700">
                                            {item}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs sm:text-sm text-gray-600 italic">
                                This is business, not gambling.
                            </p>
                        </div>

                        {/* Web Design Course */}
                        <div className="bg-[#F8FAFC] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 border border-gray-200">
                            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0F172A] mb-3 sm:mb-4">
                                2. Web Design (Skill-Based Income)
                            </h3>
                            <p className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6">
                                Learn web design skills to earn through
                                freelancing or jobs.
                            </p>
                            <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                                <p className="font-semibold text-sm sm:text-base text-[#0F172A] mb-2 sm:mb-3">
                                    You'll learn:
                                </p>
                                {[
                                    "Website basics (HTML, CSS, tools)",
                                    "Designing clean, professional websites",
                                    "How to get your first client",
                                    "Pricing your work realistically",
                                    "Building a simple portfolio",
                                ].map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start"
                                    >
                                        <div className="w-1.5 h-1.5 bg-[#1E40FF] rounded-full mt-2 mr-2 sm:mr-3 shrink-0"></div>
                                        <p className="text-xs sm:text-sm text-gray-700">
                                            {item}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs sm:text-sm text-gray-600 italic">
                                Web design is a long-term skill.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-[#0F172A]">
                <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 text-center">
                    <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 sm:mb-8 px-2">
                        Learn the Skill. Build Income. Stay Relevant.
                    </h2>
                    <a
                        href="https://chat.whatsapp.com/Lu0XXapzbtTKBbMdJbvxYp"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 sm:px-10 sm:py-4 bg-[#1E40FF] text-white rounded-lg font-bold text-sm sm:text-base md:text-lg hover:bg-[#6366F1] transition-colors mt-6 sm:mt-8 mx-auto"
                    >
                        <ArrowRightIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                        Register for Live Session
                    </a>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 py-6 sm:py-8">
                <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div>
                            <span className="font-heading text-lg sm:text-xl md:text-2xl font-bold text-[#1E40FF] tracking-tight">
                                Learn2Drop
                            </span>
                        </div>
                        <p className="text-gray-600 text-xs sm:text-sm text-center md:text-left">
                            © 2025 Learn2Drop. Practical Online Skills for Real
                            Income.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
