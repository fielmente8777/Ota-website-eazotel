import React from 'react'

const Service = () => {
    const datas = [
        {
            name: "Branding",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/930d45066591fdeea5547b4f3204b50fa3b049462e1298b13e369b4b4c5a3505?"
        },
        {
            name: "Social Media Management",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/4ecd895e35d52ea7bff05f2beadff8cb91759002fdc4c4ef66ea3d1dfd1c3702?"
        },
        {
            name: "Pricing",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/5fcbc82043447b4a0852ccd857e5632aad8dc70949ef879724a259508bd8017f?"
        },
        {
            name: "Google My Business",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/1446d9096703584bbcb44dc0675212545258594565f1be8a4f0129ffa019e61b?"
        },

        {
            name: "Local SEO",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/44bb4d90646af01ef940c2d9fdd03427fc508d4b4b4c784c60ecf310056854e8?"
        },
        {
            name: "Website Development: Eazotel & Customized (WordPress)",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/eeb7d237ba35c12a9d0676ca21f03ffb675cc8ec24e47e73278b6b816e7fe9e6?"
        },
        {
            name: "Reports",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/d66e6242881a0dcbd4bb5cca7c0ae4b97163f666da97f429216d54da79b5a322?"
        },
        {
            name: "Google Map Citation",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/0b4d05d2c49cc3d5a58d58afb7151ce79cfd0b726340b06affc82372451266e0?"
        },

        {
            name: "Pay Per Click",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/2612987ab636bd73849e562a1f25b7ee92d74e28e139092bccaf0034417b76eb?"
        },
        {
            name: "Search Engine Optimization",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/44bb4d90646af01ef940c2d9fdd03427fc508d4b4b4c784c60ecf310056854e8?"
        },
        {
            name: "Linktree Integration",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/58f06a3ff420ca617a40cb0321b33135c273ee6d16cfb4788bdaf6618595ec7f?"
        },
        {
            name: "Influencer Marketing",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/f3136b25ceec98f6f677f138b2466291fb17bd3d97e0a9fc493adeca3626ff59?"
        },

        {
            name: "Channel Manager",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/cfef52f8bf3ec566c4d720da2736eb2bb5e017803d78ddd976aea77c338252bd?"
        },
        {
            name: "Photography & Videography Cinematography",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/f4045afaa455dce9cb6c31a59eb652c4d878fa4fce7c240f992f932f767bcf73?"
        },
        {
            name: "FAQ’s",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/9dd3413b7b601b4e64c077547b367587cfc4bf842f28faeb2c4a86dfeb560dd6?"
        },
        {
            name: "OTA Optimization",
            icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/4d99272d5e0f8286a610ec999f39050748b9e9bf8fd6e10716b513e3f07fc07e"
        },
    ]
    return (
        <div className=" flex flex-col items-center py-10bg-[#E8F1FD] px-5">
            <div className="text-4xl font-bold leading-10 orange">
                <span className="font-medium blue">Our</span>{" "}
                <span className="orange">Services</span>
            </div>
            <div className="maxwidth !mt-10 w-full max-md:max-w-full">
                <div className="grid max-sm:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 px-5">

                    {datas.map((data, index) => (
                        <div className="flex items-center gap-5">
                            <div className="flex justify-center items-center px-1.5 py-2.5 w-[40px] h-10bg-[#E8F1FD] rounded-lg">
                                <img
                                    loading="lazy"
                                    src={data.icon}
                                    className="fill-orange-600 "
                                />
                            </div>
                            <div className="my-auto text-[16px] font-medium leading-6 blue">
                                {data.name}
                            </div>
                        </div>
                    ))}

                </div>
            </div>
            <div className="flex max-sm:justify-start justify-center w-full gap-5 mt-8">
                <div className="flex justify-center items-center px-1.5 py-2.5 w-10 h-10 bg-orange-50 rounded-lg">
                    <img
                        loading="lazy"
                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/34ab49a6ec834f28a117cb957573c435faf6dc2e5d8de6b88985dff253aab32c?"
                        className="aspect-square w-[100%]"
                    />
                </div>
                <div className="my-auto text-base font-medium leading-6 blue">
                    Online Revenue Management
                </div>
            </div>
        </div>
    )
}

export default Service