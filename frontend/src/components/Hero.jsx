import { motion } from "framer-motion";

function Hero() {
  return (
    <motion.div
      className="hero"
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <h1>NoteNest AI</h1>

      <p>Your Smart Study Companion</p>
    </motion.div>
  );
}

export default Hero;