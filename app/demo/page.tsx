import { PortfolioHome } from "@/components/portfolio-home";
import { getAllProjects, toCard } from "@/lib/projects";

export default function DemoPortfolioPage() {
  return <PortfolioHome projects={getAllProjects().map(toCard)} />;
}
