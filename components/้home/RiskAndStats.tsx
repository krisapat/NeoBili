"use client";

import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { references, statistics, warningSymptoms } from "@/utils/data";
import { AlertTriangle, BarChart3 } from "lucide-react";


// ==== อาการที่ควรระวัง (เฉพาะ 4 โรค) ====


export function EyeRiskAndStatsWithRefs() {
  return (
    <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl">
      {/* อาการที่ควรระวัง */}
      <Card className="shadow-md transition-all hover:shadow-lg border-2 hover:border-primary">
        <CardHeader className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-yellow-600" />
          <CardTitle>อาการที่ควรระวัง</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
            {warningSymptoms.map((symptom, idx) => (
              <li key={idx}>{symptom}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-gray-500">
            * หากพบอาการเหล่านี้ ควรรีบพบจักษุแพทย์เพื่อตรวจวินิจฉัยและรักษาอย่างเหมาะสม
          </p>
        </CardContent>
      </Card>

      {/* ข้อมูลสถิติ */}
      <Card className="shadow-md transition-all hover:shadow-lg border-2 hover:border-primary">
        <CardHeader className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary" />
          <CardTitle>ข้อมูลสถิติที่ควรรู้</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {statistics.map((stat, idx) => (
            <div key={idx}>
              <div className="flex justify-between mb-1 text-sm font-medium">
                <span>{stat.label}</span>
                <span className="font-bold">{stat.value}%</span>
              </div>
              <Progress value={stat.value} className="h-2" />
              {stat.description && (
                <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
              )}
            </div>
          ))}

          <CardDescription className="text-sm pt-3 border-t text-gray-500 space-y-1">
            * ข้อมูลอ้างอิง:
            <ul className="list-disc pl-5 space-y-1">
              {Object.entries(references).map(([key, url]) => (
                <li key={key}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {key === "1" && "WHO – Blindness and Visual Impairment Statistics"}
                    {key === "4" && "National Eye Institute – Diabetic Retinopathy"}
                    {key === "5" && "National Eye Institute – Pathologic Myopia"}
                    {key === "6" && "WHO – World Report on Vision (2019)"}
                    {key === "7" &&
                      "NCBI – Global Prevalence of Myopia and High Myopia (Holden et al., 2016)"}
                  </a>
                </li>
              ))}
            </ul>
          </CardDescription>

        </CardContent>
      </Card>
    </div>
  );
}
