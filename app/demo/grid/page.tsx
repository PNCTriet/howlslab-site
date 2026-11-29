import { DemoGridHome } from "@/components/demo-grid-home";
import { getAllProjects } from "@/lib/projects";

export default function IconGridHomePage() {
  return <DemoGridHome projects={getAllProjects()} />;
}
