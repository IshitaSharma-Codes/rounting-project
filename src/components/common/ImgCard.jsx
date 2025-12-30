import { FaLocationDot } from "react-icons/fa6";

function ImgCard() {
    return (
        <>
            <div>
                <figure >
                    <img src="https://suranarealtors.com/_next/image?url=https%3A%2F%2Fd16kjtvjhtbb3d.cloudfront.net%2Fprod%2Fuploads%2Fproperty-media%2FScreenshot%202025-07-02%20131955.png&w=750&q=75" alt="" className="rounded-tl-lg rounded-tr-lg" />
                </figure>
                <div className="py-5 px-3 border-1 border-gray-300 rounded-bl-lg rounded-br-lg">
                    <h2 className="text-xl mb-3"><a href="">Residential Plot in Shastri Nagar</a></h2>
                    <p className="flex items-center mb-[70px] text-gray-400"> <span className="text-black"><FaLocationDot /></span> Shastri Nagar</p>

                    <p className="bg-[#ebebeb] w-1/2 px-3 py-2 rounded-lg">Area:600 Sq yard</p>
                    <div className="flex justify-between my-5">
                        <h2 className="text-[26px] text-primary-color"><span className="text-base text-gray-400">Price</span>12 Cr</h2>
                        <button className="bg-primary-color py-3 px-4 text-white rounded-lg">More Details</button>
                    </div>
                </div>

            </div>
        </>
    )
}

function ProductCardDiv({data}) {
    let {thumbnail,title,description}=data
    return (
        <>
            <div className="border-1 border-gray-300 rounded-lg">
                <figure >
                    <img src={data.thumbnail} alt="" className="w-100" />
                </figure>
                <div className="py-5 px-3 ">
                    <h2 className="text-xl mb-3"><a href="">{data.title}</a></h2>
                    <p className="flex items-center mb-[70px] text-gray-400">{data.description}</p>
                </div>

            </div>
        </>
    )
}

export { ImgCard, ProductCardDiv }