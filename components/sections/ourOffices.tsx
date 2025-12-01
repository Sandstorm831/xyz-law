import { BsBuildings } from "react-icons/bs";

export default function Offices() {
  return (
    <div id="offices" className="flex justify-center w-full pt-16">
      <div className="flex flex-col pt-6 h-full w-full px-4 ">
        <div className="text-4xl md:text-5xl font-bold flex max-sm:justify-center md:justify-center w-full text-[#0B3754] text-center px-5">
          Our Offices
        </div>
        <div className="w-full flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-5 mb-5 w-full xl:w-3/4 px-5">
            <a
              className="flex flex-col sm:flex-row w-full items-center"
              href=""
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-16 lg:w-40 flex justify-center mb-4 sm:mb-0 sm:mr-4">
                <BsBuildings className="text-[#234B65]" size={150} />
              </div>
              <div className="flex flex-col text-[#0B3754] text-center sm:text-left">
                <div className="text-3xl lg:text-5xl font-bold text-[#0B3754]">
                  New York
                </div>
                <div className="text-[#234B65] text-md lg:text-xl mt-3">
                  Freedom, 10th Floor, Infinity Tower
                </div>
                <div className="text-[#234B65] text-md lg:text-xl">
                  Infinity City, Infinity Road
                </div>
                <div className="text-[#234B65] text-md lg:text-xl">
                  Manhattan, New York, USA
                </div>
                <div className="text-[#234B65] text-md lg:text-xl">5XXXX1</div>
              </div>
            </a>
            <a
              className="flex flex-col sm:flex-row w-full items-center"
              href=""
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-16 lg:w-40 flex justify-center mb-4 sm:mb-0 sm:mr-4">
                <BsBuildings className="text-[#234B65]" size={150} />
              </div>
              <div className="flex flex-col text-[#0B3754] text-center sm:text-left">
                <div className="text-3xl lg:text-5xl font-bold text-[#0B3754]">
                  London
                </div>
                <div className="text-[#234B65] text-md lg:text-xl mt-3">
                  221B Baker Street
                </div>
                <div className="text-[#234B65] text-md lg:text-xl">
                  Marylebone Road, Regent&apos;s Park
                </div>
                <div className="text-[#234B65] text-md lg:text-xl">
                  London, UK
                </div>
                <div className="text-[#234B65] text-md lg:text-xl">1XXXX2</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
