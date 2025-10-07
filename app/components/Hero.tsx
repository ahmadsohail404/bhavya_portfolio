"use client";

import Container from "@/components/ui/container";
import Badge from "@/components/ui/badge";
import Avatar from "@/components/ui/avatar";
import Button from "@/components/ui/button";
import { header, summary } from "@/lib/data";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="pt-12 md:pt-16 pb-10">
      <Container>
        {/* Stacks on mobile, tidy two-column on desktop */}
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-serif text-4xl md:text-5xl tracking-wide">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-fuchsia-500">
                {header.name}
              </span>
            </h1>

            <p className="mt-4 text-[15px] leading-relaxed text-neutral-700">
              {summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {header.roles.map((r) => (
                <motion.div
                  key={r}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Badge className="bg-white/90 border-purple-200">{r}</Badge>
                </motion.div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-neutral-700">
              <a
                className="link"
                href={`tel:${header.phone.replace(/\s/g, "")}`}
              >
                {header.phone}
              </a>
              <span className="text-neutral-300">|</span>
              <a className="link" href={`mailto:${header.email}`}>
                {header.email}
              </a>
              <span className="text-neutral-300">|</span>
              <a className="link" href={header.linkedin} target="_blank">
                LinkedIn
              </a>
            </div>

            <div className="mt-8">
              <Button
                onClick={() =>
                  document
                    .getElementById("experience")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="bg-gradient-to-r from-purple-600 to-fuchsia-500 hover:from-purple-700 hover:to-fuchsia-600"
              >
                View Experience
              </Button>
            </div>
          </motion.div>

          {/* PHOTO */}
          <motion.div
            className="justify-self-center md:justify-self-end"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {/* Tweak size/shape as you like */}
            <Avatar
              src="/bhavya.jpeg"
              alt="MK Bhavyasree"
              size={208} // 208px square (13rem) – looks balanced with h1
              rounded="rounded-3xl" // or "rounded-full" for a circle
              objectPosition="center 20%" // lift crop a bit to keep eyes centered
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
