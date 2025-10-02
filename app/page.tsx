import AnimatedText from "@/components/animation/AnimatedText";
import FadeUpWhenVisible from "@/components/animation/FadeUpWhenVisible";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import LinkButton from "@/components/้home/ButtonHome";
import InfoSection from "@/components/้home/InfoSection";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <section id="Home" className="min-h-screen w-full flex flex-col justify-center items-center -mt-15 p-4">
        <AnimatedText
          text="ตรวจหามะเร็งถุงน้ำดีด้วย AI"
          className="text-4xl md:text-6xl text-center text-primary font-bold mb-1"
        />
        <AnimatedText
          text="อัพโหลดรูปภาพตาเหลืองหรืออัลตร้าซาวนด์ระบบ AI จะวิเคราะห์และประเมินความเสี่ยงภายในไม่กี่วินาที"
          className="text-xl md:text-2xl text-center text-foreground font-bold mb-2"
        />
        <FadeUpWhenVisible>
          <div className="flex space-x-2">
            <LinkButton className="shadow-md duration-300 transition-transform hover:scale-105 hover:shadow-lg text-white" />
            <Button asChild className="shadow-md duration-300 transition-transform hover:scale-105 hover:shadow-lg text-white">
              <Link href="#infomation">ดูข้อมูลเพิ่มเติมเกี่ยวกับโรค</Link>
            </Button>
          </div>
        </FadeUpWhenVisible>
      </section >
      <section className="w-full min-h-screen flex flex-col justify-center items-center p-4 space-y-4">
        <AnimatedText
          text="อัพโหลดรูปภาพเพื่อตรวจสอบ"
          className="text-4xl md:text-6xl text-center text-primary font-bold mb-1"
        />
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          {/* Eye Yellow */}
          <FadeUpWhenVisible>
            <Card className="h-full p-8 duration-300 hover:shadow-lg transition-all border-2 hover:border-primary">
              <h2 className="text-xl font-semibold mb-3">การตรวจภาวะตาเหลือง (Jaundice Detection)</h2>
              <p className="text-sm text-muted-foreground mb-4">
                ระบบ AI สามารถวิเคราะห์รูปดวงตาเพื่อตรวจหาความผิดปกติของสีตาขาว
                ที่อาจบ่งชี้ถึงอาการตาเหลือง ซึ่งมักเกี่ยวข้องกับโรคตับหรือระบบน้ำดี
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>อัปโหลดภาพใบหน้าหรือดวงตา</li>
                <li>AI จะตรวจหาความเข้มของสีตาขาว</li>
                <li>แจ้งผลการวิเคราะห์และคำแนะนำเบื้องต้น</li>
              </ul>
            </Card>
          </FadeUpWhenVisible>

          {/* Cancer */}
          <FadeUpWhenVisible>
            <Card className="h-full p-8 duration-300 hover:shadow-lg transition-all border-2 hover:border-secondary">
              <h2 className="text-xl font-semibold mb-3">การตรวจมะเร็งถุงน้ำดี (Gallbladder Cancer Detection)</h2>
              <p className="text-sm text-muted-foreground mb-4">
                ฟังก์ชันนี้ช่วยวิเคราะห์ภาพ Ultrasound
                เพื่อค้นหาความผิดปกติที่อาจสัมพันธ์กับโรคมะเร็งถุงน้ำดี
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>อัปโหลดภาพการตรวจทางการแพทย์</li>
                <li>AI วิเคราะห์ความผิดปกติของเนื้อเยื่อ</li>
                <li>สรุปผลเบื้องต้นและส่งต่อคำแนะนำ</li>
              </ul>
            </Card>
          </FadeUpWhenVisible>
        </div>
        <LinkButton className="shadow-md duration-300 transition-transform hover:scale-105 hover:shadow-lg text-white" />
      </section>
      <section id="infomation" className="w-full min-h-screen p-4 space-y-4">
        <InfoSection />
      </section>

    </>
  );
}
