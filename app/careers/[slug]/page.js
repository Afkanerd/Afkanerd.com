import { notFound } from "next/navigation";
import JobDetailsPage from "@/components/JobDetailsPage";
import { openRoles, getRoleBySlug } from "@/data/openRoles";

export const dynamicParams = false;

export function generateStaticParams() {
  return openRoles.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const job = getRoleBySlug(slug);
  if (!job) return {};
  return {
    title: job.title,
    description: job.role[0],
    alternates: { canonical: `/careers/${job.slug}` },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const job = getRoleBySlug(slug);
  if (!job) notFound();
  return <JobDetailsPage job={job} />;
}
