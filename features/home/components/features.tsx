"use client";

import { motion } from "motion/react";
import { ContentLayout } from "@/components/layouts/content-layout";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { features } from "../data";

const Features = () => (
  <ContentLayout className="py-8 md:py-16 lg:py-24">
    <div className="flex flex-col gap-y-8 md:gap-y-12 lg:gap-y-16">
      <motion.div
        className="flex flex-col items-center gap-y-2"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <Badge variant="outline" className="mb-2 text-primary">
          Features
        </Badge>
        <h2 className="text-center text-3xl font-mono font-semibold">
          Future Breakdown
        </h2>
        <p className="text-center leading-relaxed text-muted-foreground md:max-w-lg">
          Secure, scalable, and decentralized solutions for your digital assets and
          experience the future of financial freedom.
        </p>
      </motion.div>
      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            className="rounded-md bg-linear-to-r from-neutral-600 to-secondary p-0.5"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
            whileHover={{ y: -6, scale: 1.01 }}
          >
            <Card className="h-full rounded-md border-none bg-neutral-950 md:py-8 lg:py-12">
              <CardContent className="flex flex-col items-center gap-y-2">
                <feature.icon className="size-8 text-primary" />
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="text-center leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  </ContentLayout>
);

export default Features;
