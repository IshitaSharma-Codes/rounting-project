import { Header } from "../common/Header"
import { Footer } from "../common/Footer"
import { ImgCard, ProductCardDiv } from "../common/ImgCard"
import { product } from "../../Data/ProductCard"


function Home() {
    return (
        <>
            <Header />

            {/* showing static data */}
            <section className="py-10">
                <h2 className="text-center lg:text-4xl sm:text-2xl text-lg mb-3">Our Most Impactful Properties</h2>
                <p className="text-center text-base text-gray-500 mb-10">Driving Change Through Innovation and Excellence.</p>
                <div className="max-w-[1200px] m-auto grid grid-cols-3 gap-5 mb-10">
                    <ImgCard />
                    <ImgCard />
                    <ImgCard />
                </div>
            </section>

            {/* showing data dynamicly using map function */}
            <section className="py-10">
                <h2 className="text-center lg:text-4xl sm:text-2xl text-lg mb-3">Our Product</h2>
                <div className="max-w-[1200px] m-auto grid grid-cols-3 gap-5 mb-10">
                    {
                        product.map((obj, index) => {
                            return (
                                <div className="border-1 border-gray-300 rounded-lg">
                                    <figure>
                                        <img src={obj.thumbnail} alt="" className="w-100" />
                                    </figure>
                                    <div className="py-5 px-3 ">
                                        <h2 className="text-xl mb-3"><a href="">{obj.title}</a></h2>
                                        <p className="flex items-center mb-[70px] text-gray-400">{obj.description}</p>
                                    </div>

                                </div>
                            )
                        })
                    }
                </div>
            </section>

            {/* showing data dynamicly using Props function */}

            <section className="py-10">
                <h2 className="text-center lg:text-4xl sm:text-2xl text-lg mb-3">Our Products</h2>
                <div className="max-w-[1200px] m-auto grid grid-cols-3 gap-5 mb-10">
                    {
                        product.map((obj,index) => {
                            return(
                                <ProductCardDiv key={index} data={obj}/>
                            )
                        })
                    }
                </div>
            </section>


            <Footer />
        </>
    )
}
export { Home }