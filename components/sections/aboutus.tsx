import { GoLaw } from "react-icons/go";

export default function AboutUs() {
  return (
    <div
      id="aboutus"
      className="flex justify-center bg-[#0B3754] text-[#FDC384] w-full px-4 py-16"
    >
      <div className="flex flex-col pt-6 h-full w-full md:w-3/4 lg:w-1/2">
        {/* Title */}
        <div className="flex justify-center text-3xl md:text-4xl lg:text-5xl font-bold text-center">
          <GoLaw className="mr-5" />
          About Us
        </div>

        {/* Description */}
        <div className="text-base md:text-lg text-justify mt-4 font-medium leading-relaxed">
          Incididunt nostrud qui duis velit. Ex veniam ex velit reprehenderit
          minim mollit nisi. Ad est aliqua sit eiusmod dolore veniam eiusmod do
          anim nisi in amet. Ad nulla consectetur culpa enim.Duis commodo aliqua
          do irure voluptate cupidatat eiusmod sint elit elit occaecat consequat
          eiusmod laborum.
        </div>
        <div className="text-base md:text-lg text-justify mt-2 mb-5 font-medium leading-relaxed">
          Adipisicing consectetur dolor esse quis enim quis pariatur excepteur
          aliquip consectetur ut amet laborum non. Voluptate laborum laborum
          laboris magna velit magna ex ea duis anim. Aliqua veniam amet sint
          reprehenderit anim ullamco ea duis est. Deserunt dolore labore Lorem
          qui est consectetur et occaecat ex. Elit officia ut culpa et. Tempor
          veniam irure incididunt aliquip et cillum voluptate. Officia dolor
          proident voluptate magna.Amet ex eu occaecat ullamco tempor officia
          deserunt tempor fugiat id. Cupidatat est duis consequat commodo amet
          dolor aliquip occaecat cillum nisi quis. Non ipsum pariatur aliquip ea
          deserunt occaecat veniam laboris sit Lorem est voluptate amet.
          Proident magna in culpa et veniam esse laboris adipisicing pariatur
          fugiat nostrud.
        </div>
      </div>
    </div>
  );
}
