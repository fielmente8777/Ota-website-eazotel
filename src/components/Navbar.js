import Image from "next/image";
import Link from "next/link";
import Logo from "../../public/EAZOTEL LOGO-09 1.svg";
import { MdMail } from "react-icons/md";
const Navbar = () => {
  return (
    <div className="maxwidth flex justify-between items-center w-full">
      <div className="h-[70px] relative aspect-[4/1.6]">
        <Image src={Logo} alt="eazotel" className="object-contain" fill />
      </div>
      <div className="flex items-center justify-center lg:gap-5 gap-2">
        <Link href="mailto:sachin@eazotel.com">
          <span className="flex items-center justify-center text-[#FD5C01] px-4 py-1 whitespace-nowrap rounded-md font-semibold">
            <span className="lg:mr-2 lg:mt-1">
              <span className="sr-only">mail</span>
              <MdMail size={25} />
            </span>

            <span className="para lg:block hidden">sachin@eazotel.com</span>
          </span>
        </Link>
        <Link
          href="tel:+919501868775"
          className="flex items-center lg:border lg:border-[#FD5C01]  text-[#FD5C01] px-4 py-2 whitespace-nowrap rounded-md font-semibold"
        >
          <Image
            width={20}
            height={20}
            alt="eazotel"
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/39902acf7e91a83df87a202679d26a7efdce89f770db0e854880fc0b18ccfb82?"
            // className=" max-w-6 "
          />
          <p className="para lg:block hidden"> +91 9501868775</p>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
