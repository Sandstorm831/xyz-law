"use client";

/* eslint-disable @next/next/no-img-element */
import { DrawerComp } from "@/components/StaggeredMenu";
import { menuOptions } from "@/config/drawerOptions";
import { useWindowWidth } from "@/hooks/useWindowWidth";
import { NavigationMenuStraight } from "../navbar";
import Link from "next/link";
export default function Header() {
  const width = useWindowWidth();

  return (
    <>
      <Link href="/" className="top-2 left-2 z-21 fixed text-[#0B3754]">
        <img src="/logo.svg" alt="logo.svg" className="w-16" />
      </Link>
      {width !== null && width > 1400 ? (
        <div className="z-20 fixed w-full flex justify-center mt-2">
          <NavigationMenuStraight />
        </div>
      ) : (
        <div className="top-0 right-0 z-20 fixed">
          <DrawerComp options={menuOptions} />
        </div>
      )}
    </>
  );
}
