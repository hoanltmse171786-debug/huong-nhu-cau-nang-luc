
import Section from '../components/Section.jsx'
import Card from '../components/Card.jsx'
import hero from '/images/capacity.jpg'

export default function Capacity(){
  return (
    <main>
      <section className="relative">
        <img src={hero} className="absolute inset-0 w-full h-full object-cover opacity-15" />
        <div className="container-wide py-16 relative">
          <h1 className="text-4xl md:text-5xl font-display text-sand">Hướng theo năng lực</h1>
          <p className="mt-3 text-sand/80 max-w-3xl">Đặc điểm của nguyên tắc phân phối trong giai đoạn quá độ lên CNXH.</p>
        </div>
      </section>

      <Section title="Cơ sở lý luận">
        <div className="grid md:grid-cols-2 gap-4">
          <Card icon="📖" title="Nền tảng học thuyết" desc="Trong 'Phê phán Cương lĩnh Gotha', Mác đề cập việc phân phối gắn với đóng góp lao động và năng lực." />
          <Card icon="🏭" title="Điều kiện kinh tế – xã hội" desc="Khi lực lượng sản xuất và năng suất lao động chưa đạt mức rất cao, cần phân phối theo lao động." />
        </div>
      </Section>

      <Section title="Đặc điểm chính">
        <div className="grid md:grid-cols-4 gap-4">
          <Card icon="⚖️" title="Công bằng tương đối" desc="Gắn quyền lợi với nỗ lực đóng góp – tạo động lực làm việc và kỷ luật lao động." />
          <Card icon="💳" title="Chênh lệch hợp lý" desc="Khác biệt thu nhập có kiểm soát dựa trên chất lượng, hiệu quả công việc." />
          <Card icon="🏛️" title="Vai trò Nhà nước" desc="Nhà nước điều tiết, bảo đảm an sinh và cơ hội phát triển cho mọi người." />
          <Card icon="➡️" title="Bước chuyển cần thiết" desc="Là bước đệm quan trọng để tiến tới phân phối theo nhu cầu." />
        </div>
      </Section>
    </main>
  )
}
