
import Section from '../components/Section.jsx'
import Card from '../components/Card.jsx'
import hero from '/images/conclusion.jpg'

export default function Conclusion(){
  return (
    <main>
      <section className="relative">
        <img src={hero} className="absolute inset-0 w-full h-full object-cover opacity-10" />
        <div className="container-wide py-16 relative">
          <h1 className="text-4xl md:text-5xl font-display text-sand">Kết luận & liên hệ thực tiễn</h1>
          <p className="mt-3 text-sand/80 max-w-3xl">Vận dụng linh hoạt hai nguyên tắc phân phối trong từng giai đoạn phát triển, hướng tới mục tiêu 'hưởng theo nhu cầu'.</p>
        </div>
      </section>

      <Section title="Liên hệ Việt Nam">
        <div className="grid md:grid-cols-2 gap-4">
          <Card icon="⚖️" title="Hiện nay" desc="Kết hợp các hình thức phân phối: theo lao động, theo vốn – tài sản, theo phúc lợi xã hội; bảo đảm tiến bộ và công bằng." />
          <Card icon="🧭" title="Bước đi cụ thể" desc="Công nghiệp hóa – hiện đại hóa; xây dựng cơ cấu sản xuất mới; nâng cao chất lượng nguồn nhân lực; hoàn thiện thể chế kinh tế." />
        </div>
      </Section>

      <Section title="Ý nghĩa">
        <div className="grid md:grid-cols-3 gap-4">
          <Card icon="🏗️" title="Tạo động lực phát triển" desc="Thực hiện nguyên tắc phân phối phù hợp từng giai đoạn – thúc đẩy đổi mới sáng tạo, nâng cao năng suất." />
          <Card icon="🤲" title="Xây dựng xã hội công bằng" desc="Phát triển vì con người, do con người; mọi người đều được thụ hưởng thành quả." />
          <Card icon="🚩" title="Định hướng của Đảng & Nhà nước" desc="Kiên định mục tiêu XHCN; kết hợp hài hòa tăng trưởng – công bằng – an sinh." />
        </div>
      </Section>

      <Section title="Kết luận tổng quát">
        <div className="glass rounded-2xl p-6">
          <p className="text-sand/85 leading-relaxed">
            Hai nguyên tắc phân phối <b>“hướng theo năng lực”</b> và <b>“hướng theo nhu cầu”</b> liên kết theo tiến trình lịch sử. 
            Trong hiện tại, cần phát huy động lực của <b>“hưởng theo lao động”</b> đồng thời chuẩn bị điều kiện vật chất – kỹ thuật, 
            văn hóa – xã hội để tiến tới <b>“hưởng theo nhu cầu”</b>.
          </p>
        </div>
      </Section>
    </main>
  )
}
