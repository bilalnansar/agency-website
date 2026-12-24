
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      aria-label="Chat with us on WhatsApp"
      href="https://wa.me/919353241391"
      target="_blank"
      rel="noopener noreferrer"
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, scale: 0.5 }
      }
      animate={{ opacity: 1, scale: 1 }}
      whileHover={
        shouldReduceMotion
          ? {}
          : {
              scale: 1.12,
              rotate: 8,
              y: -5,
            }
      }
      whileTap={{ scale: 0.92 }}
      transition={{
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed bottom-5 right-5 z-[80] flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_#25d36650] transition-shadow duration-300 hover:shadow-[0_12px_35px_#25d36680]"
    >
      <MessageCircle size={27} strokeWidth={2.2} />
      
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/30" />
    </motion.a>
  );
}
