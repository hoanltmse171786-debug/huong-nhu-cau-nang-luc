
import Reveal from '../components/Reveal.jsx'
export default function Card({icon='📌', title, desc}){
  return (
    <Reveal>
      <div className="glass rounded-2xl p-5 shadow-card hover:shadow-none transition">
        <div className="text-2xl">{icon}</div>
        <h3 className="mt-2 font-semibold text-amber">{title}</h3>
        <p className="mt-1 text-sm text-sand/80 leading-relaxed">{desc}</p>
      </div>
    </Reveal>
  )
}
