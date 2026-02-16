"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type CardContainerProps = {
  children: React.ReactNode;
  className?: string;
};

type CardBodyProps = React.HTMLAttributes<HTMLDivElement> & {
  /** When true, no mouse-follow tilt animation */
  disable3D?: boolean;
};

type CardItemProps = {
  children: React.ReactNode;
  className?: string;
  /**
   * translateZ in px, e.g. "50"
   */
  translateZ?: string | number;
  /**
   * Optional extra transforms
   */
  rotateX?: number;
  rotateZ?: number;
  translateX?: number;
  as?: React.ElementType;
} & React.HTMLAttributes<HTMLElement>;

const CardContext = React.createContext<{
  isHovering: boolean;
}>({
  isHovering: false,
});

export function CardContainer({ children, className }: CardContainerProps) {
  const [isHovering, setIsHovering] = React.useState(false);

  return (
    <CardContext.Provider value={{ isHovering }}>
      <div
        className={cn(
          "relative flex items-center justify-center",
          "perspective-[1200px]",
          className
        )}
      >
        <div
          className="relative h-full w-full cursor-pointer"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {children}
        </div>
      </div>
    </CardContext.Provider>
  );
}

export const CardBody = React.forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className, children, disable3D = false, ...props }, ref) => {
    const containerRef = React.useRef<HTMLDivElement | null>(null);
    const [rotation, setRotation] = React.useState({ x: 0, y: 0 });

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
      if (disable3D) return;
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const middleX = rect.width / 2;
      const middleY = rect.height / 2;

      const rotateX = ((y - middleY) / middleY) * -10; // max 10deg
      const rotateY = ((x - middleX) / middleX) * 10;
      setRotation({ x: rotateX, y: rotateY });
    };

    const handleLeave = () => {
      if (!disable3D) setRotation({ x: 0, y: 0 });
    };

    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleLeave}
        style={{
          transformStyle: "preserve-3d",
          transform: disable3D ? undefined : `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transition: "transform 150ms ease-out",
        }}
        className={cn(
          "relative rounded-2xl border border-zinc-200/80 bg-zinc-50/90 shadow-[0_18px_55px_rgba(15,23,42,0.35)] dark:border-zinc-800/80 dark:bg-zinc-900/90",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
CardBody.displayName = "CardBody";

export const CardItem = React.forwardRef<HTMLElement, CardItemProps>(
  (
    {
      children,
      className,
      translateZ = 0,
      rotateX = 0,
      rotateZ = 0,
      translateX = 0,
      as,
      style,
      ...props
    },
    ref
  ) => {
    const Component = (as || "div") as React.ElementType;

    const transform = `
      translate3d(${translateX}px, 0, ${Number(translateZ)}px)
      rotateX(${rotateX}deg)
      rotateZ(${rotateZ}deg)
    `;

    return (
      <Component
        ref={ref as any}
        style={{
          transform,
          transformStyle: "preserve-3d",
          transition: "transform 150ms ease-out",
          ...style,
        }}
        className={cn(className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
CardItem.displayName = "CardItem";

