import { motion } from 'framer-motion';

export default function SectionTitle({ index, title, hint }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 flex flex-col items-center text-center"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 font-jp text-sm text-gold">{index}</span>
      <h2 className="mt-3 font-serif text-4xl font-medium text-ivory sm:text-5xl">{title}</h2>
      <motion.span
        className="mt-5 block h-px w-16 bg-gold"
        initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
      />
      {hint && <p className="mt-4 text-xs uppercase tracking-luxe text-ivory-dim">{hint}</p>}
    </motion.div>
  );
}
