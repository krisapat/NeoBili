import AnimatedText from "@/components/animation/AnimatedText";
import FadeUpWhenVisible from "@/components/animation/FadeUpWhenVisible";
import TypingHeader from "@/components/animation/TypingHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import LinkButton from "@/components/้home/ButtonHome";
import { EyeRiskAndStatsWithRefs } from "@/components/้home/RiskAndStats";
import Link from "next/link";

export default function Home() {
  return (
    <section className="relative overflow-hidden">
      <section id="Home" className="relative min-h-screen w-full flex flex-col justify-center items-center -mt-15 p-4">
        {/*CircleBackground*/}
        <div className="inset-0 pointer-events-none -z-10">
          <div className="w-80 h-80 absolute top-[-10rem] left-[-10rem] bg-primary rounded-full blur-3xl opacity-30" />
          <div className="w-80 h-80 absolute bottom-[-10rem] right-[-10rem] bg-primary rounded-full blur-3xl opacity-30" />
        </div>
        <TypingHeader
          className="text-4xl md:text-4xl lg:text-6xl text-center text-primary font-bold mb-1"
          words={[
            'ตรวจหาดวงตาหาโรคเบาหวานขึ้นตา',
            'ตรวจหาดวงตาหาโรคต้อหิน',
            'ตรวจหาดวงตาหาโรคต้อกระจก',
            'ตรวจหาดวงตาหาโรคจอประสาทตาเสื่อมตามวัย',
            'ตรวจหาดวงตาหาโรคความดันโลหิตสูงในตา',
            'ตรวจหาดวงตาหาโรคสายตาสั้นทางพยาธิวิทยา',
            'ตรวจหาดวงตาหาโรคโรคอื่น ๆ',
          ]}
        />
        <AnimatedText
          text="อัพโหลดรูปภาพดวงตาระบบ AI จะวิเคราะห์และประเมินความเสี่ยงภายในไม่กี่วินาที"
          className="text-xl md:text-2xl text-center text-foreground font-bold mb-2"
        />
        <FadeUpWhenVisible>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 justify-center items-center">
            <LinkButton className="shadow-md duration-300 transition-transform hover:scale-105 hover:shadow-lg text-white" />
            <Button asChild className="shadow-md duration-300 transition-transform hover:scale-105 hover:shadow-lg text-white">
              <Link href="#infomation">ดูข้อมูลเพิ่มเติมเกี่ยวกับโรค</Link>
            </Button>
          </div>

        </FadeUpWhenVisible>
      </section >
      <section className="w-full min-h-screen flex flex-col justify-center items-center p-4 space-y-4">
        <AnimatedText
          text="โรคที่สามารถทดสอบได้"
          className="text-4xl md:text-6xl text-center text-primary font-bold mb-1"
        />
        <FadeUpWhenVisible>
          <Card className="h-full p-8 duration-300 hover:shadow-lg transition-all border-2 hover:border-primary">
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>สายตาปกติ (Normal)</li>
              <li>เบาหวานขึ้นตา (Diabetic Retinopathy)</li>
              <li>ต้อหิน (Glaucoma)</li>
              <li>ต้อกระจก (Cataract)</li>
              <li>จอประสาทตาเสื่อมตามวัย (AMD)</li>
              <li>ความดันโลหิตสูงในตา (Hypertensive Retinopathy)</li>
              <li>สายตาสั้นทางพยาธิวิทยา (Pathologic Myopia)</li>
              <li>โรค/ความผิดปกติอื่น ๆ (Other Eye Disorders)</li>
            </ul>
          </Card>
        </FadeUpWhenVisible>

        <LinkButton className="shadow-md duration-300 transition-transform hover:scale-105 hover:shadow-lg text-white" />
      </section>
      <section id="infomation" className="w-full min-h-screen p-4 space-y-4 flex flex-col justify-center items-center">
        <AnimatedText
          text="ข้อมูลเกี่ยวกับโรคต่างๆ"
          className="text-xl md:text-2xl text-center text-foreground font-bold mb-2"
        />
        <div className="grid md:grid-cols-2 gap-4 mt-4 w-full max-w-4xl">
          {/* เบาหวานขึ้นตา */}
          <FadeUpWhenVisible>
            <Card className="h-full p-8 duration-300 hover:shadow-lg transition-all border-2 hover:border-primary">
              <h2 className="text-xl font-semibold mb-3">เบาหวานขึ้นตา (Diabetic Retinopathy)</h2>
              <p className="text-gray-600">
                เกิดจากเบาหวานควบคุมไม่ดี ทำให้หลอดเลือดจอประสาทตาเสื่อม อาการเช่น มองไม่ชัด เห็นจุดดำลอย
              </p>
            </Card>
          </FadeUpWhenVisible>

          {/* ต้อหิน */}
          <FadeUpWhenVisible>
            <Card className="h-full p-8 duration-300 hover:shadow-lg transition-all border-2 hover:border-primary">
              <h2 className="text-xl font-semibold mb-3">ต้อหิน (Glaucoma)</h2>
              <p className="text-gray-600">
                โรคเงียบที่ความดันลูกตาสูงทำลายเส้นประสาทตา สูญเสียการมองเห็นด้านข้างอย่างช้า ๆ
              </p>
            </Card>
          </FadeUpWhenVisible>

          {/* ต้อกระจก */}
          <FadeUpWhenVisible>
            <Card className="h-full p-8 duration-300 hover:shadow-lg transition-all border-2 hover:border-primary">
              <h2 className="text-xl font-semibold mb-3">ต้อกระจก (Cataract)</h2>
              <p className="text-gray-600">
                เลนส์ตาขุ่นทำให้ตามัว เห็นแสงฟุ้งและสีซีดลง มักพบในผู้สูงอายุ
              </p>
            </Card>
          </FadeUpWhenVisible>

          {/* จอประสาทตาเสื่อมตามวัย */}
          <FadeUpWhenVisible>
            <Card className="h-full p-8 duration-300 hover:shadow-lg transition-all border-2 hover:border-primary">
              <h2 className="text-xl font-semibold mb-3">จอประสาทตาเสื่อมตามวัย (AMD)</h2>
              <p className="text-gray-600">
                จุดรับภาพกลางเสื่อม ทำให้การมองเห็นตรงกลางภาพบิดเบี้ยวหรือมัว พบในผู้สูงอายุ
              </p>
            </Card>
          </FadeUpWhenVisible>

          {/* ความดันโลหิตสูงในตา */}
          <FadeUpWhenVisible>
            <Card className="h-full p-8 duration-300 hover:shadow-lg transition-all border-2 hover:border-primary">
              <h2 className="text-xl font-semibold mb-3">ความดันโลหิตสูงในตา</h2>
              <p className="text-gray-600">
                ความดันโลหิตสูงเรื้อรังส่งผลต่อหลอดเลือดตา ทำให้จอประสาทตาเสียหายและตามัว
              </p>
            </Card>
          </FadeUpWhenVisible>

          {/* สายตาสั้นทางพยาธิวิทยา */}
          <FadeUpWhenVisible>
            <Card className="h-full p-8 duration-300 hover:shadow-lg transition-all border-2 hover:border-primary">
              <h2 className="text-xl font-semibold mb-3">สายตาสั้นทางพยาธิวิทยา (Pathologic Myopia)</h2>
              <p className="text-gray-600">
                ลูกตายืดมากผิดปกติ ทำให้จอประสาทตาบางลงและเสี่ยงหลุดลอก ตามัวและมีจุดบอด
              </p>
            </Card>
          </FadeUpWhenVisible>

          {/* โรคตาอื่น ๆ */}
          <FadeUpWhenVisible>
            <Card className="h-full p-8 duration-300 hover:shadow-lg transition-all border-2 hover:border-primary">
              <h2 className="text-xl font-semibold mb-3">โรคตาอื่น ๆ</h2>
              <p className="text-gray-600">
                รวมถึงตาแห้ง เยื่อบุตาอักเสบ จอประสาทตาหลุดลอก และโรคติดเชื้อต่าง ๆ
              </p>
            </Card>
          </FadeUpWhenVisible>
        </div>
        <AnimatedText
          text="ข้อมูลเพิ่มเติม"
          className="text-xl md:text-2xl text-center text-foreground font-bold mb-2"
        />
        <EyeRiskAndStatsWithRefs />
      </section>

    </section>
  );
}
