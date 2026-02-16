"use client";

import { motion } from "motion/react";
import { ContentLayout } from "@/components/layouts/content-layout";
import { Badge } from "@/components/ui/badge";
import { statistics } from "../data";

const Statistics = () => (
  <ContentLayout className="bg-neutral-900/70 py-8 md:py-16 lg:py-24">
    <div className="flex flex-col gap-y-8 md:gap-y-12 lg:gap-y-16">
      <motion.div
        className="flex flex-col items-center gap-y-2"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <Badge variant="outline" className="mb-2 text-primary">
          Statistics
        </Badge>
        <h2 className="text-center text-3xl font-mono font-semibold">
          Completely Leverage Product
        </h2>
        <p className="text-center leading-relaxed text-muted-foreground md:max-w-lg">
          Leading the way in blockchain innovation, we are redefining how the world
          connects, secures, and transacts and bringing a new era of decentralized
          technology.
        </p>
      </motion.div>
      <div className="flex flex-col items-center gap-y-8 md:flex-row md:justify-center md:gap-x-16 lg:gap-x-32">
        {statistics.map((statistic, index) => (
          <motion.div
            key={statistic.label}
            className="flex flex-col items-center gap-y-4"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.45, delay: index * 0.1, ease: "easeOut" }}
          >
            <h3 className="text-4xl font-bold text-primary">{statistic.value}</h3>
            <p className="text-center leading-relaxed text-muted-foreground">
              {statistic.label}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </ContentLayout>
);

export default Statistics;
