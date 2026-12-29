import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function PageLoader() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        setVisible(false);
      }
    };

    const minTimer = window.setTimeout(finish, reduceMotion ? 350 : 950);
    const maxTimer = window.setTimeout(finish, 2400);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="page-loader-overlay"
          role="status"
          aria-live="polite"
          aria-label="Loading Rohith Kumar portfolio"
          initial={{ opacity: 1 }}
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }
          }
        >
          <div className="page-loader-glow" aria-hidden="true" />

          <div className="page-loader-content">
            <motion.div
              className="page-loader-avatar-wrap"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.88 }}
              animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <img
                src="/images/rohit-profile.png"
                alt="Rohith Kumar"
                className="page-loader-avatar"
              />
            </motion.div>

            <motion.h2
              className="page-loader-name"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12 }}
            >
              Rohith Kumar
            </motion.h2>

            <motion.span
              className="page-loader-title"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={reduceMotion ? undefined : { opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.22 }}
            >
              SOFTWARE DEVELOPER
            </motion.span>

            <motion.p
              className="page-loader-welcome"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              Thank you for visiting my profile.
            </motion.p>

            <p className="page-loader-supporting">Preparing your experience...</p>

            <div className="page-loader-bar-track" aria-hidden="true">
              <motion.div
                className="page-loader-bar-fill"
                initial={reduceMotion ? false : { x: "-100%" }}
                animate={reduceMotion ? undefined : { x: "100%" }}
                transition={
                  reduceMotion ? undefined : { duration: 1.1, repeat: Infinity, ease: "easeInOut" }
                }
              />
            </div>
          </div>

          <span className="page-loader-footer">WELCOME TO MY DIGITAL SPACE</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
