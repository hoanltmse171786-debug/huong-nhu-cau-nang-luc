
import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import { motion } from 'framer-motion'
import Card from '../components/Card.jsx'
import hero from '/images/hero.jpg'

export default function Home(){
  return (
    <main>
      <section className="relative overflow-hidden">
        <img src={hero} alt="Bối cảnh lịch sử" className="absolute inset-0 w-full h-full object-cover opacity-20" />
        <div className="container-wide py-20 md:py-28 relative">
          <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.7}}
            className="text-4xl md:text-6xl font-display font-semibold text-sand">
            Hướng theo nhu cầu <span className="text-gold">&</span> Hướng theo năng lực
          </motion.h1>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2, duration:0.7}}
            className="mt-4 max-w-3xl text-sand/80">
            Tìm hiểu hai nguyên tắc phân phối quan trọng trong quá trình xây dựng xã hội chủ nghĩa và cộng sản chủ nghĩa.
          </motion.p>
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.35}} className="mt-8 flex gap-3">
            <a href="/nang-luc" className="px-5 py-3 rounded-xl bg-gold/10 border border-gold/30 text-gold hover:bg-gold/20">Theo năng lực</a>
            <a href="/nhu-cau" className="px-5 py-3 rounded-xl bg-amber/10 border border-amber/30 text-amber hover:bg-amber/20">Theo nhu cầu</a>
          </motion.div>
        </div>
      </section>

      <Section title="Giới thiệu đề tài" subtitle="Bối cảnh phát triển kinh tế – xã hội và vai trò của hai nguyên tắc phân phối">
        <div className="grid md:grid-cols-3 gap-4">
          <Card icon="📚" title="Hướng theo năng lực" desc="Nguyên tắc ở giai đoạn quá độ: làm theo năng lực, hưởng theo lao động." />
          <Card icon="🎯" title="Hướng theo nhu cầu" desc="Mục tiêu tối cao của xã hội cộng sản: đáp ứng đầy đủ nhu cầu chính đáng của mỗi cá nhân." />
          <Card icon="⚙️" title="Quá trình phát triển" desc="Vì sao phải đi qua giai đoạn 'hướng theo năng lực' trước khi đạt tới 'hướng theo nhu cầu'." />
        </div>
      </Section>

      <Section title="Những khái niệm cơ bản">
        <div className="grid md:grid-cols-3 gap-4">
          <Card icon="🏛️" title="Cơ sở lý luận" desc="Trích từ học thuyết Mác – Lênin và thực tiễn xây dựng CNXH." />
          <Card icon="🧭" title="Định hướng & mục tiêu" desc="Xây dựng hệ giá trị công bằng, tiến bộ, lấy con người làm trung tâm." />
          <Card icon="🔗" title="Liên hệ thực tiễn Việt Nam" desc="Vận dụng linh hoạt hai nguyên tắc trong từng giai đoạn phát triển." />
        </div>
      </Section>
    </main>
  )
}
