// @flow strict
import { personalData } from '@/utils/data/personal-data';
import Link from 'next/link';
import { CiLocationOn } from "react-icons/ci";
import { FaGithub, FaLinkedin, FaGlobe } from 'react-icons/fa';
import { IoMdCall } from "react-icons/io";
import { MdAlternateEmail } from "react-icons/md";
import ContactForm from './contact-form';

function ContactSection() {
  return (
    <div id="contact" className="my-12 lg:my-16 relative mt-24 text-white">
      <div className="hidden lg:flex flex-col items-center absolute top-24 -right-8">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md">
          CONTACT
        </span>
        <span className="h-36 w-[2px] bg-[#1a1443]"></span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <ContactForm />
        <div className="lg:w-3/4 ">
          <div className="flex flex-col gap-5 lg:gap-9">
            <p className="text-sm md:text-xl flex items-center gap-3">
              <MdAlternateEmail
                className="bg-[#8b98a5] p-2 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer"
                size={36}
              />
              <span>{personalData.email}</span>
            </p>
            <p className="text-sm md:text-xl flex items-center gap-3">
              <IoMdCall
                className="bg-[#8b98a5] p-2 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer"
                size={36}
              />
              <span>
                {personalData.phone}
              </span>
            </p>
            <p className="text-sm md:text-xl flex items-center gap-3">
              <CiLocationOn
                className="bg-[#8b98a5] p-2 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer"
                size={36}
              />
              <span>
                {personalData.address}
              </span>
            </p>
          </div>
          <div className="mt-8 lg:mt-16 flex items-center gap-5 lg:gap-8">
            <Link 
              target="_blank" 
              href={personalData.github} 
              className="group relative flex items-center justify-center bg-[#8b98a5] hover:bg-[#16f2b3] p-3 rounded-full hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer"
            >
              <FaGithub size={24} />
              <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col items-center z-50">
                <div className="bg-[#11152c] border border-violet-500/30 text-white text-xs rounded-lg py-2 px-3 whitespace-nowrap shadow-xl">
                  GitHub Profile
                </div>
                <div className="w-2 h-2 bg-[#11152c] border-r border-b border-violet-500/30 rotate-45 -mt-1"></div>
              </div>
            </Link>

            <Link 
              target="_blank" 
              href={personalData.linkedIn} 
              className="group relative flex items-center justify-center bg-[#8b98a5] hover:bg-[#16f2b3] p-3 rounded-full hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer"
            >
              <FaLinkedin size={24} />
              <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col items-center z-50">
                <div className="bg-[#11152c] border border-violet-500/30 text-white text-xs rounded-lg py-2 px-3 whitespace-nowrap shadow-xl">
                  LinkedIn Profile
                </div>
                <div className="w-2 h-2 bg-[#11152c] border-r border-b border-violet-500/30 rotate-45 -mt-1"></div>
              </div>
            </Link>

            <Link 
              target="_blank" 
              href="https://storymode-nx2x.vercel.app/" 
              className="group relative flex items-center justify-center bg-[#8b98a5] hover:bg-[#16f2b3] p-3 rounded-full hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer"
            >
              <FaGlobe size={24} />
              <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col items-center z-50">
                <div className="bg-[#11152c] border border-violet-500/30 text-white text-xs rounded-lg py-2 px-3 whitespace-nowrap shadow-xl flex flex-col items-center">
                  <span className="font-semibold text-[#16f2b3]">Storymode App</span>
                  <span className="text-[10px] text-gray-400 mt-0.5">storymode-nx2x.vercel.app</span>
                </div>
                <div className="w-2 h-2 bg-[#11152c] border-r border-b border-violet-500/30 rotate-45 -mt-1"></div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;