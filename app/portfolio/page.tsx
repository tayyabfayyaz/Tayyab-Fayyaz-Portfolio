import PortfolioClient from "@/app/components/portfolio_client";
import { supabase } from "@/lib/supabase";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function PortfolioPage() {
  const { data: projects, error } = await supabase.from("projects").select();

  if (error) {
    console.error("Error fetching projects:", error);
    // Handle the error appropriately in a real application
    return <div>Error loading projects.</div>;
  }

  return <PortfolioClient projects={projects || []} />;
}