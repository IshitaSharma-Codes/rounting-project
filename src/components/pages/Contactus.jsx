import { Footer } from "../common/Footer";
import { Header } from "../common/Header";

function Contactus() {
    return (
        <>
            <Header />
            <div className="container mx-auto md:my-16 p-4 md:p-8">
                <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden md:flex">
                    {/* Left Side: Contact Information */}
                    <div className="md:w-1/2 p-10 bg-indigo-700 text-white">
                        <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
                        <p className="mb-6">
                            Whether you have questions or would just like to say hello, contact us.
                        </p>
                        <div className="space-y-4">
                            {/* Address */}
                            <div className="flex items-center">
                                {/* Replace with a location icon (e.g., Heroicons) */}
                                <svg
                                    xmlns="www.w3.org"
                                    className="h-6 w-6 mr-3"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0L6.343 16.657a8 8 0 1111.314 0z"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                </svg>
                                <p>123 Main Street, City, Country</p>
                            </div>
                            {/* Phone */}
                            <div className="flex items-center">
                                {/* Replace with a phone icon */}
                                <svg
                                    xmlns="www.w3.org"
                                    className="h-6 w-6 mr-3"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                    />
                                </svg>
                                <p>+1 234 567 8900</p>
                            </div>
                            {/* Email */}
                            <div className="flex items-center">
                                {/* Replace with an email icon */}
                                <svg
                                    xmlns="www.w3.org"
                                    className="h-6 w-6 mr-3"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                    />
                                </svg>
                                <p>hello@example.com</p>
                            </div>
                        </div>
                    </div>
                    {/* Right Side: Contact Form */}
                    <div className="md:w-1/2 p-10">
                        <form action="#" method="POST">
                            <div className="mb-4">
                                <label htmlFor="name" className="block text-gray-700 font-bold mb-2">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                    required=""
                                />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="email" className="block text-gray-700 font-bold mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                    required=""
                                />
                            </div>
                            <div className="mb-4">
                                <label
                                    htmlFor="message"
                                    className="block text-gray-700 font-bold mb-2"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={4}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                    required=""
                                    defaultValue={""}
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-indigo-700 text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-600 transition duration-200"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
}

export{ Contactus }