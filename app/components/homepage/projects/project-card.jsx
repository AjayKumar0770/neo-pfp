// @flow strict

import * as React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

function ProjectCard({ project }) {

  return (
    <div className="from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37] w-full transition-all duration-500 hover:border-pink-500 hover:shadow-[0_0_35px_rgba(236,72,153,0.3)] hover:scale-[1.02] cursor-default">
      <div className="flex flex-row">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
        <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
      </div>
      <div className="px-4 lg:px-8 py-3 lg:py-5 relative flex items-center justify-between">
        <div className="flex flex-row space-x-1 lg:space-x-2">
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-red-400 transition-all duration-300 hover:scale-125 hover:shadow-[0_0_8px_#f87171]"></div>
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-orange-400 transition-all duration-300 hover:scale-125 hover:shadow-[0_0_8px_#fb923c]"></div>
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-green-200 transition-all duration-300 hover:scale-125 hover:shadow-[0_0_8px_#a7f3d0]"></div>
        </div>
        <p className="absolute left-1/2 -translate-x-1/2 text-center text-[#16f2b3] text-base lg:text-xl font-medium whitespace-nowrap">
          {project.name}
        </p>
        <div className="flex items-center gap-3 relative z-10">
          {project.code && (
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#16f2b3] transition-all duration-300 hover:scale-125 cursor-pointer"
              title="View Source Code"
            >
              <FaGithub size={18} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#16f2b3] transition-all duration-300 hover:scale-125 cursor-pointer"
              title="View Live Demo"
            >
              <FaExternalLinkAlt size={15} />
            </a>
          )}
        </div>
      </div>
      <div className="overflow-hidden border-t-[2px] border-indigo-900 px-4 lg:px-8 py-4 lg:py-8">
        <code className="font-mono text-xs md:text-sm lg:text-base">
          <div className="blink">
            <span className="mr-2 text-pink-500">const</span>
            <span className="mr-2 text-white">project</span>
            <span className="mr-2 text-pink-500">=</span>
            <span className="text-gray-400">{'{'}</span>
          </div>
          <div>
            <span className="ml-4 lg:ml-8 mr-2 text-white">name:</span>
            <span className="text-gray-400">{`'`}</span>
            <span className="text-amber-300">{project.name}</span>
            <span className="text-gray-400">{`',`}</span>
          </div>

          <div className="ml-4 lg:ml-8 mr-2">
            <span className=" text-white">tools:</span>
            <span className="text-gray-400">{` ['`}</span>
            {
              project.tools.map((tag, i) => (
                <React.Fragment key={i}>
                  <span className="text-amber-300">{tag}</span>
                  {
                    project.tools?.length - 1 !== i &&
                    <span className="text-gray-400">{`', '`}</span>
                  }
                </React.Fragment>
              ))
            }
            <span className="text-gray-400">{"],"}</span>
          </div>
          <div>
            <span className="ml-4 lg:ml-8 mr-2 text-white">myRole:</span>
            <span className="text-orange-400">{project.role}</span>
            <span className="text-gray-400">,</span>
          </div>
          <div className="ml-4 lg:ml-8 mr-2">
            <span className="text-white">Description:</span>
            <span className="text-cyan-400">{' ' + project.description}</span>
            <span className="text-gray-400">,</span>
          </div>
          {project.code && (
            <div className="ml-4 lg:ml-8 mr-2">
              <span className="text-white">code:</span>
              <span className="text-gray-400">{` '`}</span>
              <a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 hover:text-[#16f2b3] hover:underline transition-all duration-300 cursor-pointer"
              >
                {project.code}
              </a>
              <span className="text-gray-400">{`',`}</span>
            </div>
          )}
          {project.demo && (
            <div className="ml-4 lg:ml-8 mr-2">
              <span className="text-white">demo:</span>
              <span className="text-gray-400">{` '`}</span>
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 hover:text-[#16f2b3] hover:underline transition-all duration-300 cursor-pointer"
              >
                {project.demo}
              </a>
              <span className="text-gray-400">{`',`}</span>
            </div>
          )}
          <div><span className="text-gray-400">{`};`}</span></div>
        </code>
      </div>
    </div>
  );
};

export default ProjectCard;