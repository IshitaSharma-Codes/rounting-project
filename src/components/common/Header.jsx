import { Link } from "react-router"

function Header(){
    return(
        <>
        <header className="py-2 px-3 flex items-center justify-between bg-white sticky top-0 shadow-xs">
            <figure className="h-1/3">
                <img src="./images/surana-logo.webp" alt="" />
            </figure>
            <div className="flex ">
                <ul className="flex gap-[22px] me-5 py-3">
                    <li className="py-2 px-3 rounded-lg bg-[#fff5f6] text-primary-color"><Link to={'/'} aria-current="Page" >Home</Link></li>
                    <li className="py-2 px-3 rounded-lg hover:bg-[#fff5f6]hover:text-primary-color"><Link to={'/about-us'} >About</Link></li>
                    <li className="py-2 px-3 rounded-lg hover:bg-[#fff5f6] hover:text-primary-color"><Link to={'/services'} >Our Services</Link></li>
                    <li className="py-2 px-3 rounded-lg hover:bg-[#fff5f6] hover:text-primary-color"><Link to={'/properties'} >Property For</Link></li>
                    <li className="py-2 px-3 rounded-lg hover:bg-[#fff5f6] hover:text-primary-color"><Link >Rent a Property</Link></li>
                    <li className="py-2 px-3 rounded-lg hover:bg-[#fff5f6] hover:text-primary-color"><Link >Listed Properties</Link></li>
                    <li className="py-2 px-3 rounded-lg hover:bg-[#fff5f6] hover:text-primary-color"><Link to={'/contact-us'} >Contact Us</Link></li>
                </ul>
                <button className="bg-[#2b2354] mx-5 px-5  text-white rounded-lg ">Post Property</button>
            </div>
        </header>
        </>
    )
}



export{ Header }