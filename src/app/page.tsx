import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ProjectsSkeleton, SectionSkeleton } from "@/components/ui/Skeleton";

const About = dynamic(
  () => import("@/components/sections/About").then((mod) => mod.About),
  { loading: () => <SectionSkeleton /> }
);

const Skills = dynamic(
  () => import("@/components/sections/Skills").then((mod) => mod.Skills),
  { loading: () => <SectionSkeleton /> }
);

const Projects = dynamic(
  () => import("@/components/sections/Projects").then((mod) => mod.Projects),
  { loading: () => <ProjectsSkeleton /> }
);

const Experience = dynamic(
  () => import("@/components/sections/Experience").then((mod) => mod.Experience),
  { loading: () => <SectionSkeleton /> }
);

const Services = dynamic(
  () => import("@/components/sections/Services").then((mod) => mod.Services),
  { loading: () => <SectionSkeleton /> }
);

const Contact = dynamic(
  () => import("@/components/sections/Contact").then((mod) => mod.Contact),
  { loading: () => <SectionSkeleton /> }
);

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
