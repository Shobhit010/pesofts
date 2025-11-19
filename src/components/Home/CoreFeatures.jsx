import React from 'react';

// Content Array 1: "Explore Anti-Cheating Online Exam Software Features" (Proctoring Focus)
const antiCheatingFeatures = [
    {
        icon: '🛡️',
        title: 'Cheat-Free Proctoring',
        description: 'AI-enabled, in-built proctoring guarantees a secure and honest examination environment.',
    },
    {
        icon: '💻',
        title: 'Concurrent Live Tests',
        description: 'Create and conduct unlimited, simultaneous live tests from anywhere at any time.',
    },
    {
        icon: '📹',
        title: 'Live Classes & Video Library',
        description: 'Start live classes from any device, record sessions, and monetize recorded video content.',
    },
    {
        icon: '🏷️',
        title: 'White-Label Branding',
        description: 'Launch your exam platform and mobile app under your own brand identity and logo.',
    },
    {
        icon: '⚙️',
        title: 'Low-Cost, High-Feature Guarantee',
        description: 'Get guaranteed best features like speed examination and smart tools at the lowest cost.',
    },
    {
        icon: '🌎',
        title: 'Multi-Language Support',
        description: 'Upload objective & subjective papers in any local or global language for diverse exams.',
    },
];

// Content Array 2: "Conduct Online Exams With Pesofts Exam Conducting Software" (Functionality Focus)
const examConductingFeatures = [
    {
        icon: '💡',
        title: 'Intuitive & Easy to Use',
        description: 'The software is easy to operate with a simple exam builder, requiring no specialized technical staff.',
    },
    {
        icon: '📱',
        title: 'Fully Responsive Platform',
        description: 'Seamless experience on Android, iOS, and desktop with a custom-themed interface.',
    },
    {
        icon: '⏱️',
        title: 'Instant Report Generation',
        description: 'Generate quick results, detailed analysis, and comparison reports with top scorers instantly.',
    },
    {
        icon: '🤝',
        title: 'Bulk Student Management',
        description: 'Easily manage and add bulk student records via Excel for efficient enrollment.',
    },
    {
        icon: '🏢',
        title: 'Corporate Assessment Ready',
        description: 'Perfect for corporate hiring, psycho-tests, and employee training with robust security.',
    },
    {
        icon: '🤖',
        title: 'AI-Supported Live Panel',
        description: 'Features include face recognition before the exam and quick answer key generation for all problem types.',
    },
    {
        icon: '📢',
        title: 'Integrated Communication',
        description: 'Use integrated SMS and Email for test reminders, result notifications, and scholarship announcements.',
    },
    {
        icon: '🌐',
        title: 'Consistent Performance',
        description: 'Enjoy the same high performance and smooth experience across web, Android, and iOS applications.',
    },
];

// Reusable Card Component with Refined Aesthetic
const FeatureCard = ({ icon, title, description, isAntiCheating = false }) => {
    // Determine color palette based on feature type
    const iconBgColor = isAntiCheating ? 'bg-indigo-50 text-indigo-600' : 'bg-yellow-50 text-yellow-600';
    const linkColor = isAntiCheating ? 'text-indigo-600 hover:text-indigo-700' : 'text-yellow-600 hover:text-yellow-700';

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col justify-between transform hover:shadow-2xl transition duration-300 group">
            <div>
                {/* Enhanced Icon Circle */}
                <div className={`text-3xl mb-4 p-3 w-max rounded-xl ${iconBgColor} transition duration-300`}>
                    {icon}
                </div>
                
                <h3 className="text-xl font-extrabold text-gray-900 mb-2">
                    {title}
                </h3>
                
                <p className="text-gray-600 text-base mb-6">
                    {description}
                </p>
            </div>
            
            {/* Cleaner "Learn More" link */}
            <a href="#" className={`self-start font-bold text-sm flex items-center ${linkColor} transition duration-300`}>
                Learn More 
                <span className="ml-1 text-lg group-hover:translate-x-1 transition duration-200">→</span>
            </a>
        </div>
    );
};

const CoreFeatures = () => {
    return (
        <section className="py-20 md:py-32 bg-gray-50 px-4 md:px-8 font-sans">
            <div className="max-w-7xl mx-auto">
                
                {/* Section 1: Anti-Cheating Features */}
                <div className="mb-24">
                    <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 mb-2">
                        Security First
                    </p>
                    <h2 className="text-center text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                        Explore <span className="text-indigo-600">Anti-Cheating & Proctoring</span> Features
                    </h2>
                    <p className="text-center text-lg text-gray-600 max-w-2xl mx-auto mb-16">
                        Ensure the integrity of your examinations with our advanced AI proctoring, multi-device monitoring, and secure test environments.
                    </p>
                    
                    {/* Features Grid 1 (3 columns for desktop) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {antiCheatingFeatures.map((feature, index) => (
                            <FeatureCard 
                                key={`anti-cheat-${index}`} 
                                icon={feature.icon} 
                                title={feature.title} 
                                description={feature.description} 
                                isAntiCheating={true}
                            />
                        ))}
                    </div>
                </div>

                {/* --- Visual Separator --- */}
                <hr className="my-20 border-indigo-200/50" />
                
                {/* Section 2: Exam Conducting Features */}
                <div>
                    <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-yellow-600 mb-2">
                        Seamless Management
                    </p>
                    <h2 className="text-center text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                        Conduct Online Exams With <span className="text-yellow-600">Pesofts Core Functionality</span>
                    </h2>
                    <p className="text-center text-lg text-gray-600 max-w-2xl mx-auto mb-16">
                        From effortless content creation to instant report generation, manage the entire assessment lifecycle in one centralized platform.
                    </p>

                    {/* Features Grid 2 (4 columns for desktop) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {examConductingFeatures.map((feature, index) => (
                            <FeatureCard 
                                key={`core-feature-${index}`} 
                                icon={feature.icon} 
                                title={feature.title} 
                                description={feature.description}
                            />
                        ))}
                    </div>
                </div>
                
                {/* Final CTA Strip */}
                <div className="mt-20 text-center">
                    <a href="/pricing" className="inline-flex items-center justify-center bg-indigo-600 text-white py-3 px-10 rounded-full font-bold text-lg hover:bg-indigo-700 transition duration-300 shadow-xl shadow-indigo-600/30 transform hover:scale-[1.02]">
                        See All 20+ Features and Pricing
                    </a>
                </div>

            </div>
        </section>
    );
};

export default CoreFeatures;