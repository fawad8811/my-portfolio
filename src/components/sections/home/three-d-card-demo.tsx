"use client";

import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

export function ThreeDCardDemo() {
  return (
    <CardContainer className="inter-var">
      <CardBody disable3D className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.15] dark:bg-black dark:border-white/[0.12] border-black/[0.06] w-auto sm:w-[26rem] h-auto rounded-xl p-5 border">
        <CardItem
          translateZ={50}
          className="text-sm font-semibold text-neutral-700 dark:text-white"
        >
          Calm, reliable product delivery
        </CardItem>
        <CardItem
          as="p"
          translateZ={70}
          className="text-neutral-500 text-xs max-w-xs mt-2 dark:text-neutral-300"
        >
          A focused studio for mobile, web, and AI systems that don&apos;t fall
          over the moment you start to grow.
        </CardItem>
        <CardItem
          translateZ={110}
          rotateX={18}
          rotateZ={-10}
          className="w-full mt-5"
        >
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop"
            height={600}
            width={1000}
            className="h-56 w-full object-cover rounded-xl group-hover/card:shadow-xl"
            alt="Product work illustration"
          />
        </CardItem>
        <div className="flex justify-between items-center mt-10">
          <CardItem
            translateZ={40}
            translateX={-20}
            as="button"
            className="ml-1.5 px-4 py-2 rounded-xl text-[11px] font-normal text-neutral-700 dark:text-white"
          >
            View case studies →
          </CardItem>
          <CardItem
            translateZ={40}
            translateX={20}
            as="button"
            className="mr-2 px-8 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-[11px] font-semibold"
          >
            Book a call
          </CardItem>
        </div>
      </CardBody>
    </CardContainer>
  );
}

