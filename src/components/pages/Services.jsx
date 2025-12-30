import { Footer } from "../common/Footer";
import { Header } from "../common/Header";

function Services() {
    return (
        <>

        <Header/>
            <section className="bg-indigo-700 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-extrabold mb-4">
                        Our Professional Services
                    </h1>
                    <p className="text-xl mb-8">
                        We provide top-notch solutions for all your business needs.
                    </p>
                    <a
                        href="#"
                        className="bg-white text-indigo-600 font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-100 transition duration-300"
                    >
                        Get Started
                    </a>
                </div>
            </section>
            {/* 3. Services Grid Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12">
                        Services We Offer
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {/* Service Card 1 */}
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
                            <div className="text-indigo-600 mb-4">
                                {/* Example Icon (replace with actual SVG or icon library) */}
                                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-semibold mb-4">Web Development</h3>
                            <p className="text-gray-600">
                                Building responsive and modern websites using the latest
                                technologies.
                            </p>
                        </div>
                        {/* Service Card 2 */}
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
                            <div className="text-indigo-600 mb-4">
                                {/* Example Icon */}
                                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-semibold mb-4">Digital Marketing</h3>
                            <p className="text-gray-600">
                                Strategies to boost your online presence and reach a wider audience.
                            </p>
                        </div>
                        {/* Service Card 3 */}
                        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
                            <div className="text-indigo-600 mb-4">
                                {/* Example Icon */}
                                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-semibold mb-4">UI/UX Design</h3>
                            <p className="text-gray-600">
                                Creating intuitive and visually appealing user interfaces for better
                                engagement.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            {/* 4. Call to Action Section */}
            <section className="bg-gray-800 text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-4">
                        Ready to Transform Your Business?
                    </h2>
                    <p className="mb-8">
                        Contact us today to discuss your project and get a free quote.
                    </p>
                    <a
                        href="#"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition duration-300"
                    >
                        Contact Us
                    </a>
                </div>
            </section>

        <Footer/>
        </>

    )
}

export{ Services }