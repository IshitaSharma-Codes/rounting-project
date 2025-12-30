import { Footer } from "../common/Footer";
import { Header } from "../common/Header";

function Properties() {
    return (
        <>
            <Header />
            <main className="container mx-auto my-28 p-4">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Sidebar / Filters (Left Column for larger screens) */}
                    <aside className="md:w-1/4 bg-white p-4 shadow-md rounded-lg">
                        <h2 className="text-lg font-semibold mb-3">Filters</h2>
                        {/* Filter options go here */}
                        <div className="space-y-2">
                            <label className="block">
                                <input type="checkbox" className="mr-2" /> Houses
                            </label>
                            <label className="block">
                                <input type="checkbox" className="mr-2" /> Apartments
                            </label>
                            {/* More filters... */}
                        </div>
                    </aside>
                    {/* Property Listings Area (Right Column for larger screens) */}
                    <section className="md:w-3/4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {/* Example Property Card (Repeat this block for each property) */}
                            <div className="bg-white shadow-md rounded-lg overflow-hidden">
                                <img
                                    src="via.placeholder.com"
                                    alt="Property Image"
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-4">
                                    <h3 className="text-xl font-bold mb-1">Modern Villa</h3>
                                    <p className="text-gray-600 mb-2">Miami, FL</p>
                                    <p className="text-2xl font-semibold text-blue-600">$550,000</p>
                                    <a
                                        href="#"
                                        className="mt-3 block text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                                    >
                                        View Details
                                    </a>
                                </div>
                            </div>
                            {/* Repeat Card (Example 2) */}
                            <div className="bg-white shadow-md rounded-lg overflow-hidden">
                                <img
                                    src="via.placeholder.com"
                                    alt="Property Image"
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-4">
                                    <h3 className="text-xl font-bold mb-1">Cozy Apartment</h3>
                                    <p className="text-gray-600 mb-2">New York, NY</p>
                                    <p className="text-2xl font-semibold text-blue-600">$320,000</p>
                                    <a
                                        href="#"
                                        className="mt-3 block text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                                    >
                                        View Details
                                    </a>
                                </div>
                            </div>
                            {/* Repeat Card (Example 3) */}
                            <div className="bg-white shadow-md rounded-lg overflow-hidden">
                                <img
                                    src="via.placeholder.com"
                                    alt="Property Image"
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-4">
                                    <h3 className="text-xl font-bold mb-1">Suburban Home</h3>
                                    <p className="text-gray-600 mb-2">Los Angeles, CA</p>
                                    <p className="text-2xl font-semibold text-blue-600">$780,000</p>
                                    <a
                                        href="#"
                                        className="mt-3 block text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                                    >
                                        View Details
                                    </a>
                                </div>
                            </div>
                            {/* End Property Card */}
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </>
    )
}

export{ Properties }