import Image from "next/image";
import Link from "next/link";
import Logo from "../../public/EAZOTEL LOGO-09 1.svg";

const Navbar = () => {
  return (
    <div className="maxwidth flex justify-between items-center w-full">
      <div className="h-[70px] relative aspect-[4/1.6]">
        <Image src={Logo} alt="eazotel" className="object-contain" fill />
      </div>
      <Link
        href="tel:+919501868775"
        className="flex items-center border border-[#FD5C01]  text-[#FD5C01] px-4 py-2 whitespace-nowrap rounded-md font-semibold"
      >
        <Image
          width={20}
          height={20}
          alt="eazotel"
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/39902acf7e91a83df87a202679d26a7efdce89f770db0e854880fc0b18ccfb82?"
          // className=" max-w-6 "
        />
        <p className="para"> +91 9501868775</p>
      </Link>
    </div>
  );
};

export default Navbar;
