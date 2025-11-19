import React, { useState } from 'react';

// Data structure for the FAQ content
const faqData = [
    {
        question: 'What is Online Testing Software?',
        answer: 'Online Testing Software is an Exam Conducting Software. With this software, everyone can conduct their students\' online tests using a fully featured Web & App Based System.',
    },
    {
        question: 'Is My Data Secure In This System?',
        answer: 'Yes, your data is **highly secure**. We use industry-standard **encryption** and robust security protocols, backed by reliable cloud providers like Google Cloud and AWS, to protect all user and test data.',
    },
    {
        question: 'Is Proctoring Available In Pesofts Software?',
        answer: 'Yes, integrated **proctoring features** are available. We offer both live and AI-based monitoring, utilizing face recognition and window lock technology to ensure complete exam integrity and a cheat-free environment.',
    },
    {
        question: 'Can I Get A Free Pesofts Software Demo First?',
        answer: 'Absolutely! You can get a **free demo** to experience the platform firsthand. Please click the prominent "Try Free Demo" button to instantly request access and consultation.',
    },
    {
        question: 'How Do I Make an Online Test Paper?',
        answer: 'Our system includes an **easy-to-use exam builder panel**. You can upload questions manually, in bulk via Excel, or use our AI-compatible feature for quick question entry. Our dedicated support team provides detailed guidance and training.',
    },
];

const FAQSection = () => {
    // State to manage which FAQ item is open (using index)
    const [openIndex, setOpenIndex] = useState(null);

    // Function to handle opening/closing of the FAQ item
    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20 md:py-32 bg-white px-4 md:px-8 font-sans">
            <div className="max-w-4xl mx-auto">
                
                {/* Title and Subtitle */}
                <h2 className="text-center text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                    Frequently Asked <span className="text-indigo-600">Questions</span>
                </h2>
                <p className="text-center text-xl text-gray-600 max-w-2xl mx-auto mb-16">
                    Find quick answers to the most common queries about our online examination software.
                </p>

                <div className="space-y-4">
                    {faqData.map((item, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div 
                                key={index} 
                                className={`border border-gray-200 rounded-xl shadow-md overflow-hidden transition-all duration-300 ${isOpen ? 'ring-2 ring-indigo-500 shadow-xl' : 'hover:shadow-lg'}`}
                            >
                                {/* Question Button (Accordion Header) */}
                                <button 
                                    className={`flex justify-between items-center w-full p-5 text-left font-bold text-lg transition duration-300 ${isOpen ? 'bg-indigo-600 text-white' : 'bg-white text-gray-900 hover:bg-gray-50'}`}
                                    onClick={() => toggleFAQ(index)}
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-answer-${index}`}
                                >
                                    <span>{item.question}</span>
                                    {/* Icon for accordion state (SVG for cleaner look) */}
                                    <span className={`ml-4 transform transition-transform duration-300 ${isOpen ? 'rotate-180 text-yellow-300' : 'rotate-0 text-indigo-600'}`}>
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                                    </span>
                                </button>

                                {/* Answer Content (Accordion Body) */}
                                <div 
                                    id={`faq-answer-${index}`}
                                    // Use max-height for smooth height transition
                                    className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                                    style={{
                                        // Ensure padding is applied only when open
                                        padding: isOpen ? '20px' : '0 20px', 
                                        paddingTop: isOpen ? '0' : '0',
                                        paddingBottom: isOpen ? '20px' : '0',
                                    }}
                                >
                                    {/* Inner div to apply vertical padding and background */}
                                    <div className="text-gray-700 p-5 pt-0 text-base leading-relaxed bg-gray-50/50">
                                        {item.answer}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
                
                {/* Contact CTA below FAQ */}
                <div className="mt-16 text-center bg-indigo-50 p-8 rounded-xl border border-indigo-200 shadow-inner">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        Still Have Questions?
                    </h3>
                    <p className="text-lg text-indigo-700 mb-6">
                        If you couldn't find the answer, our support team is ready to help 24/7.
                    </p>
                    <a href="/contact" className="inline-flex items-center justify-center bg-yellow-500 text-gray-900 py-3 px-8 rounded-full font-bold text-lg hover:bg-yellow-600 transition duration-300 shadow-md shadow-yellow-500/40">
                        Contact Support Team &rarr;
                    </a>
                </div>

            </div>
        </section>
    );
};

export default FAQSection;