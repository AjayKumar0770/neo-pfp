// @flow strict

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";


function AboutSection() {
  return (
    <div id="about" className="my-12 lg:my-16 relative">
      <div className="hidden lg:flex flex-col items-center absolute top-16 -right-8">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md">
          ABOUT ME
        </span>
        <span className="h-36 w-[2px] bg-[#1a1443]"></span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        <div className="order-2 lg:order-1">
          <p className="font-medium mb-5 text-[#16f2b3] text-xl uppercase">
            Who I am?
          </p>
          <p className="text-gray-200 text-sm lg:text-lg mb-8 leading-relaxed">
            {personalData.description}
          </p>
          {personalData.languages && (
            <div className="mt-6">
              <p className="font-medium mb-3 text-[#16f2b3] text-lg uppercase">
                Languages
              </p>
              <div className="flex flex-wrap gap-3">
                {personalData.languages.map((lang, index) => (
                  <span key={index} className="bg-[#1a1443] text-white border border-[#353951] px-4 py-2 rounded-full text-xs sm:text-sm font-medium hover:border-violet-500 transition-all duration-300">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="flex justify-center order-1 lg:order-2">
          <Image
            src={personalData.profile}
            width={280}
            height={280}
            alt={personalData.name}
            className="rounded-lg transition-all duration-1000 grayscale hover:grayscale-0 hover:scale-110 cursor-pointer"
            style={{ width: 'auto', height: 'auto' }}
          />
        </div>
      </div>
    </div>
  );
};

export default AboutSection;