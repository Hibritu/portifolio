import Skills from "@/components/Skills";
import BackButton from "@/components/BackButton";
import PageShell from "@/components/PageShell";

export const metadata = {
  title: "Skills | Hibritu Diresss",
  description: "Laravel, Node.js, Express, Flutter, Next.js skills",
};

export default function SkillsPage() {
  return (
    <PageShell>
      <BackButton />
      <Skills />
    </PageShell>
  );
}
