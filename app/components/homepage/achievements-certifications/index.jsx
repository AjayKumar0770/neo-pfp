// @flow strict
import { achievementsData } from "@/utils/data/achievements";
import { certificationsData } from "@/utils/data/certifications";
import Image from "next/image";
import { FaTrophy, FaCertificate } from "react-icons/fa";
import GlowCard from "../../helper/glow-card";

function AchievementsCertifications() {
  return (
    <div id="achievements-certifications" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <Image
        src="/section.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute top-0 -z-10"
        priority
      />
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            Achievements & Certifications
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Achievements */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2 px-3">
              <FaTrophy className="text-pink-500" /> Achievements
            </h3>
            <div className="flex flex-col gap-6">
              {achievementsData.map(achievement => (
                <GlowCard key={achievement.id} identifier={`achievement-${achievement.id}`}>
                  <div className="p-3 relative text-white">
                    <Image
                      src="/blur-23.svg"
                      alt="Hero"
                      width={1080}
                      height={200}
                      className="absolute bottom-0 opacity-80"
                    />
                    <div className="flex items-start gap-x-6 px-3 py-5">
                      <div className="text-violet-500 transition-all duration-300 hover:scale-125 mt-1">
                        <FaTrophy size={28} />
                      </div>
                      <div>
                        <p className="text-base sm:text-lg mb-2 font-medium">
                          {achievement.title}
                        </p>
                        <p className="text-sm text-[#d3d8e8]">{achievement.details}</p>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2 px-3">
              <FaCertificate className="text-[#16f2b3]" /> Certifications
            </h3>
            <div className="flex flex-col gap-6">
              {certificationsData.map(cert => (
                <GlowCard key={cert.id} identifier={`certification-${cert.id}`}>
                  <div className="p-3 relative text-white">
                    <Image
                      src="/blur-23.svg"
                      alt="Hero"
                      width={1080}
                      height={200}
                      className="absolute bottom-0 opacity-80"
                    />
                    <div className="flex justify-center">
                      {cert.date && (
                        <p className="text-xs sm:text-sm text-[#16f2b3]">
                          {cert.date}
                        </p>
                      )}
                    </div>
                    <div className="flex items-start gap-x-6 px-3 py-5">
                      <div className="text-violet-500 transition-all duration-300 hover:scale-125 mt-1">
                        <FaCertificate size={28} />
                      </div>
                      <div>
                        <p className="text-base sm:text-lg mb-2 font-medium">
                          {cert.title}
                        </p>
                        <p className="text-sm text-[#d3d8e8]">{cert.issuer}</p>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AchievementsCertifications;
