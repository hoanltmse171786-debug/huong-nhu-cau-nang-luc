
import Section from '../components/Section.jsx'
import Card from '../components/Card.jsx'
import hero from '/images/needs.jpg'

export default function Needs(){
  return (
    <main>
      <section className="relative">
        <img src={hero} className="absolute inset-0 w-full h-full object-cover opacity-10" />
        <div className="container-wide py-16 relative">
          <h1 className="text-4xl md:text-5xl font-display text-sand">Hướng theo nhu cầu</h1>
          <p className="mt-3 text-sand/80 max-w-3xl">Mục tiêu tối cao của xã hội cộng sản chủ nghĩa – khi con người được thỏa mãn đầy đủ nhu cầu chính đáng.</p>
        </div>
      </section>

      <Section title="Khái niệm & điều kiện tiền đề">
        <div className="grid md:grid-cols-2 gap-4">
          <Card icon="🚀" title="Lực lượng sản xuất cao" desc="Năng suất lao động xã hội đạt mức rất cao; của cải dồi dào vượt qua tình trạng khan hiếm." />
          <Card icon="🧩" title="Chế độ công hữu vững chắc" desc="Sở hữu tư liệu sản xuất mang tính xã hội; lợi ích gắn với cộng đồng." />
          <Card icon="🤝" title="Ý thức xã hội cao" desc="Con người có đạo đức, tinh thần trách nhiệm, tôn trọng lợi ích chung." />
          <Card icon="🛠️" title="Lao động là nhu cầu tự thân" desc="Lao động sáng tạo – tự do – không bị cưỡng bức, hướng tới phát triển toàn diện." />
        </div>
      </Section>

      <Section title="Ý nghĩa">
        <div className="grid md:grid-cols-3 gap-4">
          <Card icon="🌱" title="Phát triển toàn diện con người" desc="Tạo điều kiện để mỗi cá nhân phát triển hài hòa về trí – đức – thể – mỹ." />
          <Card icon="🏙️" title="Văn minh & công bằng" desc="Xã hội không còn áp bức, bóc lột; thực hiện phân phối theo nhu cầu chính đáng." />
          <Card icon="🕊️" title="Giải phóng con người" desc="Xóa bỏ tha hóa; con người làm chủ quá trình sáng tạo và hưởng thụ." />
        </div>
      </Section>
    </main>
  )
}
