"use client";

import { motion, useReducedMotion } from "motion/react";
import { IconPlayerPlay } from "@tabler/icons-react";
import Image from "next/image";
import { ContentLayout } from "@/components/layouts/content-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <ContentLayout>
      <div className="flex min-h-screen items-center justify-center">
        <div className="grid gap-y-20 md:grid-cols-2 md:items-center md:gap-8 lg:gap-12">
          <motion.div
            className="flex flex-col gap-y-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
            >
              <Badge variant="outline" className="text-primary">
                <div className="size-2 rounded-full bg-primary"></div>
                Decentralized
              </Badge>
            </motion.div>
            <motion.h1
              className="text-3xl font-mono font-bold leading-tight md:text-4xl lg:text-5xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
            >
              Revolutionizing Web3 Finance
            </motion.h1>
            <motion.p
              className="leading-relaxed text-muted-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
            >
              Secure, scalable, and decentralized solutions for your digital assets
              and experience the future of financial freedom.
            </motion.p>
            <motion.div
              className="flex items-center gap-x-4"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <Button>Get Started</Button>
              <Button variant="outline">
                <IconPlayerPlay />
                Watch Video
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            className="justify-self-center md:justify-self-end"
            initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: "easeOut" }}
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -14, 0], rotate: [0, 1.8, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                      rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                    }
              }
            >
              <Image
                src="/assets/3d/shape-1.png"
                alt="Hero Shape"
                width={500}
                height={500}
                className="w-64 md:w-full"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </ContentLayout>
  );
};

export default Hero;
