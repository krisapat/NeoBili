import AnimatedText from "@/components/animation/AnimatedText";
import FadeUpWhenVisible from "@/components/animation/FadeUpWhenVisible";
import TypingHeader from "@/components/animation/TypingHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import LinkButton from "@/components/home/ButtonHome";
import { EyeRiskAndStatsWithRefs } from "@/components/home/RiskAndStats";
import SwiperHero from "@/components/home/SwiperHero";
import { diseases } from "@/utils/data";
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
          className="text-4xl md:text-5xl lg:text-6xl text-center text-primary font-extrabold mb-4"
          words={[
            'ระบบวิเคราะห์ความเสี่ยงโรคดวงตาด้วย AI',
            'ดูแลดวงตาคุณก่อนสายเกินไป 👁️',
            'ตรวจสุขภาพตาอย่างง่ายด้วยเทคโนโลยีอัจฉริยะ',
          ]}
        />
        
        <AnimatedText
          text="อัพโหลดรูปภาพดวงตาระบบ AI จะวิเคราะห์และประเมินความเสี่ยงภายในไม่กี่วินาที"
          className="text-xl md:text-2xl text-center text-foreground font-bold mb-2"
        />
        <SwiperHero />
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
            <ul className="list-disc pl-5 space-y-2 dark:text-gray-100 text-gray-600">
              <li>สายตาปกติ (Normal)</li>
              <li>เบาหวานขึ้นตา (Diabetic Retinopathy)</li>
              <li>สายตาสั้นทางพยาธิวิทยา (Pathologic Myopia)</li>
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
        <div className="grid md:grid-cols-2 gap-4 mt-4 w-full max-w-5xl">
          {diseases.map(({ key, title, description }) => (
            <FadeUpWhenVisible key={key}>
              <Card className="h-full p-8 duration-300 hover:shadow-lg transition-all border-2 hover:border-primary">
                <h2 className="text-xl font-semibold mb-3">{title}</h2>
                <p className="dark:text-gray-100 text-gray-600 leading-relaxed">{description}</p>
              </Card>
            </FadeUpWhenVisible>
          ))}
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
