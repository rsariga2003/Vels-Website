"use client";

import React from "react";
import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
  variant?: "fade-up" | "zoom-in" | "flip-down" | "slide-left";
  delay?: number;
}

export const ScrollReveal: React.FC<Props> = ({ children, variant = "fade-up", delay = 0 }) => {
  const variants = {
    "fade-up": {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 }
    },
    "zoom-in": {
      hidden: { opacity: 0, scale: 0.96 },
      visible: { opacity: 1, scale: 1 }
    },
    "flip-down": {
      hidden: { opacity: 0, rotateX: -15 },
      visible: { opacity: 1, rotateX: 0 }
    },
    "slide-left": {
      hidden: { opacity: 0, x: 20 },
      visible: { opacity: 1, x: 0 }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10px" }}
      transition={{ duration: 0.35, delay: delay * 0.5, type: "spring", stiffness: 135, damping: 17 }}
      variants={variants[variant]}
      style={{ transformPerspective: 1200 }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
