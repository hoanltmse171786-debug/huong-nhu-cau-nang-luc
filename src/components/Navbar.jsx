
import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const linkCls = ({isActive}) => `px-3 py-2 rounded-xl transition-colors ${isActive ? 'bg-amber/20 text-gold' : 'text-sand/80 hover:text-gold'}`

export default function Navbar(){
  return (
    <motion.header initial={{y:-40, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.6}}
      className="sticky top-0 z-50 border-b border-amber/10 bg-onyx/80 backdrop-blur">
      <nav className="container-wide flex items-center gap-3 py-3">
        <Link to="/" className="font-display text-lg text-gold tracking-wide">Hướng theo nhu cầu & năng lực</Link>
        <div className="ml-auto flex gap-1">
          <NavLink to="/" className={linkCls} end>Giới thiệu</NavLink>
          <NavLink to="/nang-luc" className={linkCls}>Theo năng lực</NavLink>
          <NavLink to="/nhu-cau" className={linkCls}>Theo nhu cầu</NavLink>
          <NavLink to="/vi-sao" className={linkCls}>Vì sao</NavLink>
          <NavLink to="/ket-luan" className={linkCls}>Kết luận</NavLink>
        </div>
      </nav>
    </motion.header>
  )
}
