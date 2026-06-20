import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Projects from "@/components/Projects";
import { projects } from "@/data/projects";

export default function AllProjectsPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-accent/15 selection:text-accent">
      <Navbar />
      <div className="pt-32 pb-24 px-6 md:px-12">
        <Projects
          projectList={projects}
          showAllButton={false}
          title="All Projects"
          subtitle="Browse every project in the portfolio and click any card to view full details."
        />
      </div>
      <Footer />
    </main>
  );
}
