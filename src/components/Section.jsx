
import { motion } from 'framer-motion'
export default function Section({title, subtitle, children}){
  return (
    <section className="container-wide my-16">
      {title && <motion.h2 initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration:0.6}}
        className="text-3xl md:text-4xl font-display text-gold mb-4">{title}</motion.h2>}
      {subtitle && <motion.p initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} className="text-sand/70 mb-6">{subtitle}</motion.p>}
      <div>{children}</div>
    </section>
  )
}
