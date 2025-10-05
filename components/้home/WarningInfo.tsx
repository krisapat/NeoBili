import { Info } from "lucide-react";

const WarningInfo = () => {
    return (
        <>
            <div className="mt-6 flex items-start gap-2 bg-yellow-50 border border-yellow-200 p-3 rounded-xl">
                <Info className="text-yellow-600 w-5 h-5 mt-0.5" />
                <p className="text-sm text-yellow-700 leading-relaxed">
                    ⚠️ <b>หมายเหตุ:</b> เป็นการตรวจด้วย <b>AI เบื้องต้น</b> โปรดพบ
                    <b>จักษุแพทย์</b> เพื่อยืนยันผลและรับการตรวจอย่างละเอียด
                </p>
            </div>
        </>
    )
}
export default WarningInfo