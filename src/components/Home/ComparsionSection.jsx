import React from 'react';

// Data structure for the comparison points
const comparisonData = {
    others: [
        {
            icon: '❌', // Changed to a definitive failure icon
            title: 'Manual Question Uploads',
            description: 'Many examination software platforms still require manual, time-consuming question paper uploading.',
        },
        {
            icon: '🐌', // Changed to a slowness icon
            title: 'Outdated User Interface',
            description: 'Poor front-end design means a clunky experience and high investment required for minor features.',
        },
        {
            icon: '⚠️', // Changed to a caution icon
            title: 'No Integrated Payment Gateway',
            description: 'Lacking an inbuilt payment gateway, requiring complex third-party integration for payment collection.',
        },
        {
            icon: '🔒', // Changed to a locked icon
            title: 'Zero Customization',
            description: 'Most vendors fail to provide white-label features or theme customization options.',
        },
    ],
    pesofts: [
        {
            icon: '⚡', // Changed to a speed icon
            title: 'AI-Powered Paper Uploading',
            description: 'Automatically create and quickly upload papers with smart recognition features into the software.',
        },
        {
            icon: '🚀', // Changed to a boost icon
            title: 'Superior Modern Design',
            description: 'Access the latest features and a fully optimized, intuitive user experience for less investment.',
        },
        {
            icon: '✅', // Changed to a check icon
            title: 'Inbuilt Payment Gateway',
            description: 'Direct and secure bank transactions through a fully integrated, hassle-free payment gateway.',
        },
        {
            icon: '💎', // Changed to a premium icon
            title: 'Full White-Label Customization',
            description: 'Full white-label custom themes available to market and showcase your institutional branding effectively.',
        },
    ],
};

// Reusable Card for Comparison Item (Enhanced UI)
const ComparisonItem = ({ icon, title, description, isPesofts = false }) => {
    // Define contrasting color schemes
    const itemBg = isPesofts ? 'bg-indigo-50/80' : 'bg-red-50/70';
    const iconBg = isPesofts ? 'bg-indigo-200 text-indigo-700' : 'bg-red-200 text-red-700';
    const titleColor = isPesofts ? 'text-indigo-800' : 'text-red-800';

    return (
        <div className={`flex items-start p-5 rounded-xl transition duration-300 ${itemBg}`}>
            <div className={`text-2xl mr-4 p-3 w-max rounded-full ${iconBg}`}>
                {icon}
            </div>
            <div>
                <h3 className={`text-xl font-bold ${titleColor} mb-1`}>{title}</h3>
                <p className="text-sm text-gray-600">{description}</p>
            </div>
        </div>
    );
};

const ComparisonSection = () => {
    return (
        <section className="py-20 md:py-32 bg-gray-50 px-4 md:px-8 font-sans">
            <div className="max-w-6xl mx-auto">
                
                {/* Title */}
                <h2 className="text-center text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                    The Smart Choice: Why Choose <span className="text-indigo-600">Pesofts?</span>
                </h2>
                <p className="text-center text-xl text-gray-600 max-w-3xl mx-auto mb-16">
                    Compare our modern, feature-rich platform against the limitations of traditional examination software vendors.
                </p>
                
                {/* Comparison Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    
                    {/* Panel 1: Other Vendors (Muted, Negative Style) */}
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
                        <h3 className="text-2xl font-extrabold text-gray-700 mb-10 border-b-2 border-gray-200 pb-4">
                            🚫 The Traditional Approach
                        </h3>
                        <div className="space-y-6">
                            {comparisonData.others.map((item, index) => (
                                <ComparisonItem 
                                    key={`other-${index}`} 
                                    icon={item.icon} 
                                    title={item.title} 
                                    description={item.description}
                                />
                            ))}
                        </div>
                        
                        {/* Secondary Button */}
                        <div className="mt-12 text-center">
                            <a href="#" className="inline-flex items-center text-indigo-600 font-semibold text-base border-2 border-indigo-300 py-3 px-8 rounded-full hover:bg-indigo-50 transition duration-300 shadow-sm">
                                Review Full Market Comparison &rarr;
                            </a>
                        </div>
                    </div>
                    
                    {/* Panel 2: Pesofts Examination Software (Highlight Primary Style) */}
                    <div className="bg-white p-8 rounded-2xl shadow-2xl border-4 border-indigo-600/50 relative transform ">
                        
                        {/* Highlight Ribbon */}
                        <span className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold py-1 px-4 rounded-bl-xl tracking-wider uppercase">
                            The Smarter Choice
                        </span>

                        <h3 className="text-2xl font-extrabold text-indigo-600 mb-10 border-b-4 border-yellow-500 pb-4">
                          ✅ The Pesofts Advantage
                        </h3>
                        <div className="space-y-6">
                            {comparisonData.pesofts.map((item, index) => (
                                <ComparisonItem 
                                    key={`pesofts-${index}`} 
                                    icon={item.icon} 
                                    title={item.title} 
                                    description={item.description}
                                    isPesofts={true}
                                />
                            ))}
                        </div>
                        
                        {/* Primary Button (Matching Hero CTA) */}
                        <div className="mt-12 text-center">
                            <a href="/demo" className="inline-flex items-center bg-indigo-600 text-white py-3 px-10 rounded-full font-bold text-lg hover:bg-indigo-700 transition duration-300 shadow-xl shadow-indigo-600/30">
                                Start Your Free Trial Today
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ComparisonSection;