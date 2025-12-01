"use client";

import { Social } from "@/config/partnersInfo";
import { useState, useEffect } from "react";
import clsx from "clsx";
/* eslint-disable @next/next/no-img-element */
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FaDribbble, FaFacebookF, FaInstagram, FaMedium } from "react-icons/fa";

export default function PeopleCard({
  name,
  designation,
  photo,
  info,
  social,
}: {
  name: string;
  designation: string;
  photo: string;
  info: string;
  social: Social;
}) {
  photo = `/images/skulls/skull${Math.floor(Math.random() * 6) + 1}.avif`;
  const [isTouch, setIsTouch] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsTouch(navigator.maxTouchPoints > 0);
    }
  }, []);
  return (
    <div className="w-full flex items-stretch overflow-hidden">
      <div className="group relative h-[500px] w-full rounded-lg bg-[#0B3754]">
        <Dialog>
          <DialogTrigger asChild>
            <img
              src={photo}
              alt="wardens playing chess"
              className={clsx(
                "cursor-pointer absolute inset-0 w-full h-full object-cover object-top rounded-lg shadow-[0_10px_14px_5px_rgba(0,0,0,0.2)] transition duration-300 ease-in-out",
                isTouch
                  ? "opacity-100"
                  : "opacity-95 group-hover:opacity-40 groub-hover:bg-black group-hover:blur-sm"
              )}
            />
          </DialogTrigger>
          <DialogContent className="w-full">
            <DialogHeader>
              <DialogTitle>{name}</DialogTitle>
              <DialogDescription>{designation}</DialogDescription>
            </DialogHeader>
            <div className="w-full rounded-lg h-[500px] overflow-y-scroll flex flex-col justity-center">
              <img
                src={photo}
                alt="wardens playing chess"
                className={clsx(
                  "w-full h-full object-cover object-top rounded-lg"
                )}
              />
              <div className="mt-5 py-1 whitespace-pre-line">{info}</div>
            </div>
            <DialogFooter className="sm:justify-start">
              <a href={social.linkedin} className="flex">
                <FaLinkedinIn
                  className={clsx("text-[#FDC384] opacity-100 text-xl mr-3")}
                />
                <FaXTwitter
                  className={clsx("text-[#FDC384] opacity-100 text-xl mr-3")}
                />
                <FaFacebookF
                  className={clsx("text-[#FDC384] opacity-100 text-xl mr-3")}
                />
                <FaInstagram
                  className={clsx("text-[#FDC384] opacity-100 text-xl mr-3")}
                />
                <FaMedium
                  className={clsx("text-[#FDC384] opacity-100 text-xl mr-3")}
                />
                <FaDribbble
                  className={clsx("text-[#FDC384] opacity-100 text-xl mr-3")}
                />
              </a>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <div
          className={clsx(
            "absolute font-bold left-8 text-[#FDC384] text-3xl p-1 border-0 rounded-md",
            isTouch
              ? "bottom-24"
              : "bottom-8 transition-transform duration-300 ease-in-out group-hover:-translate-y-16"
          )}
        >
          {name}
        </div>
        <div
          className={clsx(
            "absolute text-2xl left-8 top-[396px] text-[#FDC384] p-1 border-0 rounded-md",
            isTouch
              ? "opacity-100"
              : "opacity-0 group-hover:opacity-100 group-hover:delay-300 group-hover:duration-300 transition duration-300"
          )}
        >
          {designation}
        </div>
        <a href={social.linkedin}>
          <FaLinkedinIn
            className={clsx(
              "absolute left-9 bottom-4 text-[#FDC384]",
              isTouch
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100 group-hover:delay-300 group-hover:duration-300 transition duration-300"
            )}
          />
        </a>
        <a href={social.linkedin}>
          <FaXTwitter
            className={clsx(
              "absolute left-16 bottom-4 text-[#FDC384]",
              isTouch
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100 group-hover:delay-300 group-hover:duration-400 transition duration-300"
            )}
          />
        </a>
        <a href={social.linkedin}>
          <FaFacebookF
            className={clsx(
              "absolute left-24 bottom-4 text-[#FDC384]",
              isTouch
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100 group-hover:delay-300 group-hover:duration-500 transition duration-300"
            )}
          />
        </a>
        <a href={social.linkedin}>
          <FaInstagram
            className={clsx(
              "absolute left-32 bottom-4 text-[#FDC384]",
              isTouch
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100 group-hover:delay-300 group-hover:duration-600 transition duration-300"
            )}
          />
        </a>
        <a href={social.linkedin}>
          <FaMedium
            className={clsx(
              "absolute left-40 bottom-4 text-[#FDC384]",
              isTouch
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100 group-hover:delay-300 group-hover:duration-700 transition duration-300"
            )}
          />
        </a>
        <a href={social.linkedin}>
          <FaDribbble
            className={clsx(
              "absolute left-48 bottom-4 text-[#FDC384]",
              isTouch
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100 group-hover:delay-300 group-hover:duration-800 transition duration-300"
            )}
          />
        </a>
      </div>
    </div>
  );
}
