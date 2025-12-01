import { PartnerInfo } from "@/config/partnersInfo";
import PeopleCard from "@/components/PeopleCards";
import React from "react";
export default function MeetOurTeam() {
  return (
    <div id="ourteam" className="flex justify-center w-full pt-16">
      <div className="flex flex-col pt-6 h-full w-3/4">
        <div className="text-3xl sm:text-4xl md:text-5xl font-bold flex justify-center w-full text-[#0B3754] text-center px-2">
          Meet our team
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4 mt-5 mb-5">
          {PartnerInfo.map((partner, index) => {
            return (
              <React.Fragment key={index}>
                <PeopleCard
                  name={partner.name}
                  designation={partner.designation}
                  info={partner.info}
                  photo={partner.image}
                  social={partner.socials}
                />
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
