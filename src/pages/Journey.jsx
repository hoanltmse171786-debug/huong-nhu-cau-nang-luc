
import Section from '../components/Section.jsx'
import Card from '../components/Card.jsx'
import hero from '/images/journey.jpg'

export default function Journey(){
  return (
    <main>
      <section className="relative">
        <img src={hero} className="absolute inset-0 w-full h-full object-cover opacity-10" />
        <div className="container-wide py-16 relative">
          <h1 className="text-4xl md:text-5xl font-display text-sand">Vì sao phải qua 'Hướng theo năng lực'?</h1>
          <p className="mt-3 text-sand/80 max-w-3xl">Giải thích các yêu cầu kinh tế – xã hội – kỹ thuật để từng bước tiến tới 'hướng theo nhu cầu'.</p>
        </div>
      </section>

      <Section title="Lý do chính">
        <div className="grid md:grid-cols-3 gap-4">
          <Card icon="📈" title="Về kinh tế" desc="Giai đoạn quá độ đòi hỏi tích lũy, đầu tư, nâng cao năng suất và chất lượng – cần động lực từ phân phối theo lao động." />
          <Card icon="🧠" title="Về con người & ý thức xã hội" desc="Rèn luyện trách nhiệm, kỷ luật, tinh thần cộng đồng để sẵn sàng cho phân phối theo nhu cầu." />
          <Card icon="🛠️" title="Về điều kiện kỹ thuật" desc="Phát triển khoa học – công nghệ, tự động hóa, hiện đại hóa sản xuất – nền tảng vật chất cho xã hội no đủ." />
        </div>
      </Section>

      <Section title="Kết luận ngắn">
        <div className="grid md:grid-cols-1 gap-4">
          <Card icon="➡️" title="Bước chuyển tất yếu" desc="Không thể nhảy vọt trực tiếp từ xã hội cũ sang 'hướng theo nhu cầu'; cần giai đoạn 'hướng theo năng lực, hưởng theo lao động' làm nền." />
        </div>
      </Section>
    </main>
  )
}
