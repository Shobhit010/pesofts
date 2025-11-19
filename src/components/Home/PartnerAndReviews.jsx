import react from 'react';

// Data for Integration/Service Partners (Cloud Providers)
const servicePartners = [
    // Using inline SVG content for GCP
    { name: 'Google Cloud Platform', logo: 'https://img.icons8.com/?size=100&id=WHRLQdbEXQ16&format=png&color=000000', url: '#' },
    // Using inline SVG content for AWS
    { name: 'Amazon Web Services', logo: 'https://img.icons8.com/?size=100&id=33039&format=png&color=000000', url: '#' },
    // Using the external PNG link for Azure
    { name: 'Microsoft Azure', logo: 'https://img.icons8.com/?size=100&id=VLKafOkk3sBX&format=png&color=000000', url: '#' },
];

// Data for Client Review Platforms (Unchanged)
const reviewPlatforms = [
    { name: 'GoodFirms', logo: 'src/assets/goodfirms.png', url: '#' },
    { name: 'GetApp', logo: 'src/assets/getapp.png', url: '#' },
    { name: 'Capterra', logo: 'src/assets/capterra.png', url: '#' },
];

// Data for Testimonials (Unchanged)
const testimonials = [
    {
        image: 'https://placehold.co/80x80/29335C/FFFFFF?text=KT', // Placeholder for Mr. Thakur
        quote: "Pesofts is revolutionizing online test series software with a responsive mobile examination app. We focused only on marketing-oriented software making for education and private sectors to grow.",
        name: "MR. KANCHAN THAKUR",
        designation: "IES MASTER",
    },
    {
        image: 'https://placehold.co/80x80/29335C/FFFFFF?text=MK', // Placeholder for Mr. Kumar
        quote: "I switched from other vendors to pesofts and surprised because they handle and manage my exam management process very quickly, and they have a best-supported team for providing service at any time.",
        name: "MR. MUKESH KUMAR",
        designation: "CAREER ENDEAVOUR",
    },
    {
        image: 'https://placehold.co/80x80/29335C/FFFFFF?text=DR', // Placeholder for Mr. Raj
        quote: "These guys have extreme focus on the education sector. I hope to see innovation in the exam process through them. Pesofts have the Best Online examination system for creating offline and online exams. Best of luck.",
        name: "MR. DESH RAJ",
        designation: "CHANAKYA ACADEMY",
    },
];


// Reusable Logo Card Component (Updated to handle inline SVG vs. Image URL)
const LogoCard = ({ name, logo, isReview = false }) => {
    // Check if the logo is an SVG string
    const isSvg = logo && logo.trim().startsWith('<svg');

    return (
        <div 
            className={`flex items-center justify-center p-4 h-28 rounded-xl border border-gray-200 transition duration-300 shadow-md ${isReview ? 'bg-white' : 'bg-gray-100'} grayscale hover:grayscale-0 hover:shadow-xl hover:scale-[1.02]`}
        >
            {isSvg ? (
                // Render SVG using dangerouslySetInnerHTML
                <div 
                    // eslint-disable-next-line react/no-danger
                    dangerouslySetInnerHTML={{ __html: logo }} 
                    className="h-full w-auto max-h-16" // Constraints for SVG wrapper
                />
            ) : (
                // Render as external image
                <img 
                    src={logo} 
                    alt={`${name} Logo`} 
                    className="h-full w-auto object-contain"
                    // Fallback for visual integrity
                    onError={(e) => { e.target.onerror = null; e.target.src = ''; e.target.alt = name; e.target.className = "text-xl font-bold text-gray-700 p-2"; }}
                />
            )}
        </div>
    );
};

// Reusable Testimonial Card Component (Unchanged)
const TestimonialCard = ({ image, quote, name, designation }) => (
    <div className="bg-white p-8 rounded-3xl shadow-xl border-t-4 border-indigo-500 flex flex-col items-center text-center transform hover:shadow-2xl transition duration-300 h-full">
        
        {/* Quote Icon */}
        <div className="text-4xl text-indigo-400 mb-4">
            <svg className="w-10 h-10 mx-auto" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M13.84 5C11.66 5 10 6.66 10 8.84V13.5C10 15.15 11.35 16.5 13 16.5H16.5C18.15 16.5 19.5 15.15 19.5 13.5V8.84C19.5 6.66 17.84 5 15.66 5H13.84ZM4.84 5C2.66 5 1 6.66 1 8.84V13.5C1 15.15 2.35 16.5 4 16.5H7.5C9.15 16.5 10.5 15.15 10.5 13.5V8.84C10.5 6.66 8.84 5 6.66 5H4.84Z"/></svg>
        </div>

        {/* Quote */}
        <p className="text-gray-700 text-lg italic mb-6">
            "{quote}"
        </p>

        {/* Name and Designation */}
        <div className="pt-4 border-t border-gray-100 w-full mt-auto">
            {/* Client Image Placeholder */}
            <div className="w-16 h-16 rounded-full bg-gray-200 mb-3 mx-auto overflow-hidden shadow-md ring-2 ring-indigo-500/50">
                <img 
                    src={image} 
                    alt={name} 
                    // Fallback style for simple text placeholder if image fails
                    className="object-cover w-full h-full" 
                    onError={(e) => { e.target.onerror = null; e.target.style.backgroundColor = '#29335C'; e.target.style.color = 'white'; e.target.alt = name.split(' ').map(n => n[0]).join(''); e.target.className = "w-full h-full flex items-center justify-center text-xl font-bold"; }}
                />
            </div>
            <p className="text-xl font-extrabold text-gray-900 leading-snug">{name}</p>
            <p className="text-md font-semibold text-indigo-600 mt-1">{designation}</p>
        </div>
    </div>
);


const PartnersAndReviews = () => {
    return (
        <section className="py-20 md:py-32 bg-white px-4 md:px-8 font-sans">
            <div className="max-w-7xl mx-auto">
                
                {/* --- Section 1: Testimonials (Made Primary) --- */}
                <h2 className="text-center text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                    Why Business Owners <span className="text-indigo-600">Choose Pesofts Software</span>
                </h2>
                <p className="text-center text-xl text-gray-600 max-w-3xl mx-auto mb-16">
                    Hear directly from top educators and business leaders about the value Pesofts delivers daily.
                </p>
                
                {/* Testimonial Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    {testimonials.map((t, index) => (
                        <TestimonialCard key={`test-${index}`} {...t} />
                    ))}
                </div>

                {/* Action Buttons (CTAs) */}
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center mb-24">
                    <a href="/case-studies" className="inline-flex items-center justify-center bg-indigo-600 text-white py-3 px-10 rounded-full font-bold text-lg hover:bg-indigo-700 transition duration-300 shadow-xl shadow-indigo-600/30 transform hover:scale-[1.02]">
                        Read Our Case Studies
                    </a>
                    <a href="/clients" className="inline-flex items-center justify-center bg-white border-2 border-indigo-300 text-indigo-700 py-3 px-10 rounded-full font-bold text-lg hover:bg-indigo-50 transition duration-300">
                        View All Clients &rarr;
                    </a>
                </div>
                
                {/* --- Section 2: Review Platforms (Social Proof) --- */}
                <h3 className="text-center text-sm font-bold uppercase tracking-[0.2em] text-gray-400 mb-8">
                    Featured on Leading Review Platforms
                </h3>
                
                {/* Review Platform Grid (Uses Logos) */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 mb-24 ">
                    {reviewPlatforms.map((platform, index) => (
                        <LogoCard 
                            key={`review-${index}`} 
                            name={platform.name} 
                            logo={platform.logo} 
                            isReview={true} 
                        />
                    ))}
                </div>
                
                {/* --- Section 3: Technology Partners (Reliability) --- */}
                <h3 className="text-center text-sm font-bold uppercase tracking-[0.2em] text-gray-400 mb-8">
                    Built on the World's Most Reliable Cloud Infrastructure
                </h3>
                
                {/* Cloud Partner Grid (Uses Logos) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {servicePartners.map((partner, index) => (
                        <LogoCard 
                            key={`partner-${index}`} 
                            name={partner.name} 
                            logo={partner.logo} 
                        />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default PartnersAndReviews;