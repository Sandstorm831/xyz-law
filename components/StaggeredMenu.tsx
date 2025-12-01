"use client";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useEffect, useState } from "react";
import { HamburgerDrawer } from "./hamburgerButton";
import { FaRegWindowClose } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";

type DrawerProps = {
  options: DrawerOption[];
};

export type DrawerOption = {
  id: string;
  label: string;
  path?: string;
  children?: DrawerOption[];
};

export function DrawerComp({ options }: DrawerProps) {
  const [stack, setStack] = useState<DrawerOption[][]>([options]);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const current = stack[stack.length - 1];

  function onOption(opt: DrawerOption) {
    if (opt.children) {
      setStack((prev) => [...prev, opt.children!]);
    } else {
      router.push(opt.path ? opt.path : "/");
      setStack([options]);
      setOpen(false);
    }
  }

  useEffect(() => {
    if (open === false) {
      setStack([options]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function goBack() {
    if (stack.length > 1) {
      setStack((prev) => prev.slice(0, -1));
    } else setOpen(false);
  }

  return (
    <Drawer direction="left" modal={true} open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <HamburgerDrawer active={open} setActive={setOpen} />
      </DrawerTrigger>
      <DrawerContent className="w-full sm:w-3/4 md:w-1/2 lg:w-1/3 xl:w-1/4 h-full bg-[#0B3754] bg-cover bg-center">
        <DrawerHeader>
          <DrawerTitle className="text-5xl text-[#FDC384]">
            XYZ Law
          </DrawerTitle>
        </DrawerHeader>
        <div className="px-4 py-3 border-b border-gray-300 flex items-center justify-between">
          <div onClick={goBack} className="text-[#FDC384] cursor-pointer">
            <AnimatePresence mode="wait">
              <motion.span
                key={stack.length > 1 ? "back" : "close"}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                transition={{ duration: 0.2 }}
                className="inline-block "
              >
                {stack.length > 1 ? (
                  <IoIosArrowBack size={25} />
                ) : (
                  <FaRegWindowClose size={25} />
                )}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="w-6" />
        </div>

        <div className="flex-1 overflow-y-auto p-4 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.ul
              key={stack.length}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-2"
            >
              {current.map((opt) => (
                <li key={opt.id}>
                  <button
                    onClick={() => onOption(opt)}
                    className="w-full text-left px-2 py-2 rounded hover:text-[#e4b077] text-[#FDC384] text-2xl cursor-pointer"
                    data-vaul-no-drag
                  >
                    {opt.label}
                  </button>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
        <DrawerFooter>
          <DrawerClose>
            {/* <HamburgerDrawer active={open} setActive={setOpen} /> */}
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
