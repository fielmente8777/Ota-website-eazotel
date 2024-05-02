import Image from 'next/image';
import Link from "next/link";
import Logo from "../../public/EAZOTEL LOGO-09 1.svg";
const Footer = () => {
    return (
        <div className='bg-[#E8F1FD]'>

            <div className="maxwidth flex flex-col para items-center py-3.5 px-5">
                <Image
                    loading="lazy"
                    src={Logo}
                    alt='eazotel'
                    className="max-w-full aspect-[2.86] w-[218px]"
                />
                <div className="flex gap-5 justify-between mt-7 w-full max-w-[1200px] max-md:flex-wrap max-md:max-w-full">
                    <div className="flex gap-4 max-md:flex-col">
                        <div className="self-start para blue !font-semibold leading-7">
                            Address:
                        </div>
                        <div className="flex gap-5 mt-[2px] leading-6 max-md:flex-col">
                            <div className="flex-1 para blue">
                                We Work Forum, DLF Cyber City, DLF Phase 3, Gurugram, Haryana
                                122002
                            </div>
                            <div className="shrink-0 w-[2px] h-[72px] max-md:w-full max-md:h-[1px] border border-[#0A3A75]" />
                            <div className="flex-1 para blue">
                                Eazotel Technologies, 71-75 Shelton St, LondonWC2H 9JQ, United
                                Kingdom
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-4 max-md:flex-col">
                        <div className="self-start para blue whitespace-nowrap !font-semibold leading-7">
                            Contact Details:
                        </div>
                        <div className="flex flex-col flex-1 justify-center py-0.5 text-base leading-6">
                            <Link href="tel:9501868775" className="flex gap-2">
                                <img
                                    loading="lazy"
                                    alt='phone'
                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/6452b289998a3c444eb82762fa4d36aa1727e3c8725bda0eb7df67caddfd5dc3?"
                                    className="shrink-0 w-6 aspect-square"
                                />
                                <div className="flex-1 para blue">+91 9501868775</div>
                            </Link>
                            <Link href="mailto:sachin@eazotel.com" className="flex gap-2 mt-5 whitespace-nowrap">
                                <img
                                    loading="lazy"
                                    alt='image'
                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b59fd20728cbf8d7c5a06380f44cd8dae2eb4de4d50611b696cee2b8559c8299?"
                                    className="shrink-0 w-6 aspect-square"
                                />
                                <div className="flex-1 para blue">Sachin@eazotel.com</div>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="mt-16 para blue !font-semibold leading-6 max-md:mt-10">
                    © 2020 Eazotel
                </div>
                <div className="text-sm para blue leading-5">
                    Privacy Policy | Terms & Conditions | Cookies
                </div>
            </div>
        </div>

    )
}

export default Footer