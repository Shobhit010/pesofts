import React from 'react';

// Reusable component for structured list items in Section 2
const DeepDiveFeatureItem = ({ icon, title, content }) => (
    <div className="flex p-5 bg-white rounded-xl shadow-lg border-t-4 border-indigo-600 transition duration-300 hover:shadow-xl">
        <div className=" text-3xl mr-4 text-indigo-600">
            {icon}
        </div>
        <div>
            <h4 className="text-xl font-bold text-gray-900 mb-1">{title}</h4>
            <p className="text-gray-600 text-base">{content}</p>
        </div>
    </div>
);


const ProductDeepDive = () => {
    return (
        <section className="py-20 md:py-32 bg-gray-50 px-4 md:px-8 font-sans">
            <div className="max-w-4xl mx-auto">
                
                {/* 1. SECTION: Know More Before Buying Pesofts Online Exam Software */}
                <div className="mb-20">
                    <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 mb-2">
                        Platform Overview
                    </p>
                    <h2 className="text-center text-4xl md:text-5xl font-extrabold text-gray-900 mb-10">
                        Know More Before <span className="text-indigo-600">Buying Pesofts Software</span>
                    </h2>
                    
                    <div className="bg-white p-6 rounded-xl shadow-lg mb-6">
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Pesofts provides a <b>digital-friendly education system</b> enabling colleges, institutions, and corporate sectors to manage, create, and assess exams for both students and employees. This platform is trusted by bodies preparing for major national competitive exams such as <b>UPSC, GATE, IIT JEE, AIIMS, SSC, and IBPS</b>.
                        </p>
                    </div>
                    
                    {/* Highlighted Quote/Value Proposition */}
                    <p className="text-xl text-gray-800 leading-normal border-l-4 border-yellow-500 pl-6 bg-white p-6 rounded-xl shadow-lg italic">
                        "The exclusive features of this system, such as <b> robust security</b>, <b>user-friendliness</b>, and <b>accessibility</b> by authorized persons, enhance the user’s experience for conducting online exams and managing assessments hassle-free."
                    </p>
                </div>

                {/* 2. SECTION: Basic Features you Should Know before Buying */}
                <div className="mb-20">
                    <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-yellow-600 mb-2">
                        Core Functionality
                    </p>
                    <h3 className="text-center text-3xl md:text-4xl font-extrabold text-gray-900 mb-12">
                        Essential Features You Should Know
                    </h3>

                    {/* Feature Grid with DeepDiveFeatureItem component */}
                    <div className="space-y-6">
                        <DeepDiveFeatureItem
                            icon="🤖"
                            title="AI-Compatible Question Upload"
                            content="Our system is compatible with AI, enabling you to quickly upload question papers/items in any local or global language format."
                        />
                        <DeepDiveFeatureItem
                            icon="🤝"
                            title="24/7 Best Supportive Team"
                            content="An experienced team provides 24x7 support, ensuring all examination-related queries and issues are resolved instantly."
                        />
                        <DeepDiveFeatureItem
                            icon="💬"
                            title="Integrated SMS & Email Notifications"
                            content="Integrated communication ensures test takers are aware of all necessary exam notifications, results, and updates instantly."
                        />
                        <DeepDiveFeatureItem
                            icon="📊"
                            title="Instant Detailed Results"
                            content="The system generates detailed results and performance analytics immediately upon exam completion, reducing administrative burden."
                        />
                    </div>
                </div>
                
                {/* 3. SECTION: Importance of Online Examination System */}
                <div className="mb-20">
                    <h3 className="text-center text-3xl font-extrabold text-gray-900 mb-8">
                        The True <span className="text-indigo-600">Value of an Online Examination System</span>
                    </h3>
                    
                    <div className="bg-white p-6 rounded-xl shadow-lg space-y-6">
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Technological advancements have made it crucial for educational institutions to adopt online examination software for effective learner evaluation. Our platform significantly <b>reduces the administrative burden</b> by automating result generation and utilizing its proctoring feature as an invigilator.
                        </p>
                        
                        <h4 className="text-xl font-bold text-indigo-600 pt-4 border-t border-gray-100">Exams Anywhere, Anytime</h4>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Computer-based exams help lessen student anxiety. With Pesofts, students can conveniently <b>take the exam anywhere and anytime</b> from the comfort of their home, promoting better mental well-being and flexibility.
                        </p>

                        <h4 className="text-xl font-bold text-indigo-600 pt-4 border-t border-gray-100">Improved Communication & Guidance</h4>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Instant detailed results allow teachers to provide <b>accurate, immediate feedback</b> and guidance for improvement, strengthening the bond between instructors and trainees. Automatic checking and online proctoring also save significant costs.
                        </p>
                    </div>
                </div>

                {/* 4. SECTION: Types of Exam Software/System Pesofts Provided (Bulleted Summary) */}
                <div className="mb-20">
                    <h3 className="text-center text-3xl font-extrabold text-gray-900 mb-10">
                        Types of Exam Software <span className="text-yellow-600">Pesofts Provides</span>
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        
                        {/* Type 1 Card */}
                        <div className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-indigo-500">
                            <h4 className="text-2xl font-extrabold text-gray-900 mb-3">Full-Service Platform</h4>
                            <ul className="text-lg text-gray-700 space-y-2 list-inside">
                                <li className="flex items-start"><span className="text-indigo-500 mr-2 font-bold">●</span> Website based & Fully Responsive.</li>
                                <li className="flex items-start"><span className="text-indigo-500 mr-2 font-bold">●</span> Supports iOS and Android.</li>
                                <li className="flex items-start"><span className="text-indigo-500 mr-2 font-bold">●</span> Customized Dashboard per client requirements.</li>
                            </ul>
                        </div>
                        
                        {/* Type 2 Card */}
                        <div className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-yellow-500">
                            <h4 className="text-2xl font-extrabold text-gray-900 mb-3">Web-Based Testing System</h4>
                            <ul className="text-lg text-gray-700 space-y-2 list-inside">
                                <li className="flex items-start"><span className="text-yellow-500 mr-2 font-bold">●</span> Web-based only (Computer Screens).</li>
                                <li className="flex items-start"><span className="text-yellow-500 mr-2 font-bold">●</span> Does not include a customized dashboard.</li>
                                <li className="flex items-start"><span className="text-yellow-500 mr-2 font-bold">●</span> Not compatible with iOS or Android.</li>
                            </ul>
                        </div>
                    </div>
                    <p className="text-md text-gray-600 mt-6 text-center">
                        Our knowledgeable support team provides a complete description of both versions to help you choose the best fit.
                    </p>
                </div>

                {/* 5. SECTION: What Pesofts Think For Students and Teachers */}
                <div className="mb-16 bg-white p-8 rounded-2xl shadow-2xl border-t-4 border-indigo-700">
                    <h3 className="text-center text-3xl font-extrabold text-gray-900 mb-8">
                        Our Focus: <span className="text-indigo-600">Students and Teachers</span>
                    </h3>
                    
                    <p className="text-xl text-gray-800 leading-relaxed border-l-4 border-gray-300 pl-4 mb-6 italic">
                        "We incorporated features into this online examination software by keeping the holistic requirements of both <b>teachers and learners</b> in mind."
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h4 className="text-2xl font-bold text-gray-900 mb-3">For Learners (Students)</h4>
                            <ul className="space-y-2 text-lg text-gray-700">
                                <li><strong className="text-indigo-600">Anxiety Reduction:</strong> Take exams anytime/anywhere in comfort.</li>
                                <li><strong className="text-indigo-600">Engagement:</strong> Supports various question formats (MCQ’s, True/False).</li>
                                <li><strong className="text-indigo-600">Improvement:</strong> Instant detailed results provide insight into areas requiring development.</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-2xl font-bold text-gray-900 mb-3">For Educators (Teachers)</h4>
                            <ul className="space-y-2 text-lg text-gray-700">
                                <li><strong className="text-indigo-600">Immediate Feedback:</strong> Analyzed results allow for instant and accurate guidance.</li>
                                <li><strong className="text-indigo-600">Efficiency:</strong> Automatic grading and online proctoring reduce manual administrative burden.</li>
                                <li><strong className="text-indigo-600">Scalability:</strong> Built for unlimited multi-login admin access for smooth organizational adoption.</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                {/* FINAL CALL TO ACTION (Before FAQ) */}
                <div className="text-center mt-16">
                    <a href="/demo" className="inline-flex items-center justify-center bg-yellow-500 text-gray-900 py-4 px-12 rounded-full font-bold text-xl hover:bg-yellow-600 transition duration-300 shadow-xl shadow-yellow-500/40 transform hover:scale-[1.03]">
                        TRY FREE DEMO NOW &rarr;
                    </a>
                </div>

            </div>
        </section>
    );
};

export default ProductDeepDive;