import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";


function Footer() {
    return (
        <>
            <footer className="bg-primary-color py-5">
                <div className="max-w-[1200px] m-auto grid grid-cols-[30%_20%_20%_auto] gap-5">
                    <div className="py-10">
                        <h3 className="text-white text-[22px] font-semibold mb-5">
                            About Surana Realtors
                        </h3>
                        <p className="text-white text-[18px] leading-7">
                            Proudly radiating the power of undaunted success since 1987, Surana realtors has established its stature as one of Rajasthan’s finest realtors.
                        </p>
                        <div className="flex gap-4 mt-6">
                            <button className="flex justify-center items-center w-[30px] h-[30px] border-1 border-[#fff] rounded-[50%] text-white hover:bg-white hover:text-primary-color">
                                <FaFacebookF/>
                            </button>
                            <button className="flex justify-center items-center w-[30px] h-[30px] border-1 border-[#fff] rounded-[50%] text-white hover:bg-white hover:text-primary-color">
                                <FaInstagram />
                            </button>
                            <button className="flex justify-center items-center w-[30px] h-[30px] border-1 border-[#fff] rounded-[50%] text-white hover:bg-white hover:text-primary-color">
                                <FaLinkedinIn />
                            </button>
                            <button className="flex justify-center items-center w-[30px] h-[30px] border-1 border-[#fff] rounded-[50%] text-white hover:bg-white hover:text-primary-color">
                                <FaYoutube />
                            </button>
                            
                        </div>
                    </div>
                    <div className="py-10">
                        <h3 className="text-white text-[18px] font-semibold mb-5">
                            Property For
                        </h3>
                        <ul>
                            <li className="text-white mb-2"><a href="">Residential</a></li>
                            <li className="text-white mb-2"><a href="">Commercial</a></li>
                            <li className="text-white mb-2"><a href="">Industrial</a></li>
                            <li className="text-white mb-2"><a href="">Agricultural</a></li>
                        </ul>
                    </div>
                    <div className="py-10">
                        <h3 className="text-white text-[18px] font-semibold mb-5">
                            Quick Link
                        </h3>
                        <ul>
                            <li className="text-white mb-2"><a href="">Rent A Property</a></li>
                            <li className="text-white mb-2"><a href="">Blog</a></li>
                            <li className="text-white mb-2"><a href="">Terms & Conditions</a></li>
                            <li className="text-white mb-2"><a href="">Privacy Policy</a></li>
                        </ul>
                    </div>
                    <div className="py-10">
                        <h3 className="text-white text-[18px] font-semibold mb-5">
                            Newsletter
                        </h3>
                        <form className="my-5">
                            <input className="bg-white w-60  p-3 rounded-lg " type="email" placeholder="Enter Your Email Address"/>
                        </form>
                        
                        <button className="bg-[#2b2354] text-[18px] w-60 p-3  text-white rounded-lg ">Subscribe Now</button>
                    </div>
                </div>
            </footer>
        </>
    )
}


export { Footer }