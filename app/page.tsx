import { Hero } from "@/components/hero";
import { AiHrDepartment } from "@/components/sections/ai-hr-department";
import { AiRecruitment } from "@/components/sections/ai-recruitment";
import { AiAts } from "@/components/sections/ai-ats";
import { AiInterviewer } from "@/components/sections/ai-interviewer";
import { AiAttendance } from "@/components/sections/ai-attendance";
import { AiPayroll } from "@/components/sections/ai-payroll";
import { AiChat } from "@/components/sections/ai-chat";
import { AiAnalytics } from "@/components/sections/ai-analytics";
import { FinalCta } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <AiHrDepartment />
      <AiRecruitment />
      <AiAts />
      <AiInterviewer />
      <AiAttendance />
      <AiPayroll />
      <AiChat />
      <AiAnalytics />
      <FinalCta />
    </main>
  );
}
