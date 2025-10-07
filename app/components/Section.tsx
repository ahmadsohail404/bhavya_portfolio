"use client";

import Container from "@/components/ui/container";
import { motion } from "framer-motion";

export default function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-10 md:py-14">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.6, ease: [0.21, 0.79, 0.32, 1] }}
        >
          <div className="mb-6">
            <h2 className="text-base md:text-lg font-semibold tracking-wide text-neutral-900">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm text-neutral-600 mt-1">{subtitle}</p>
            )}
          </div>
          {children}
        </motion.div>
      </Container>
    </section>
  );
}
