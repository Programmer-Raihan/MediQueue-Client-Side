import TutorDetails from "@/components/TutorDetails";

export const metadata = {
  title: "Tutor Details",
};

export default async function TutorDetailsPage({ params }) {
  const { id } = await params;

  return <TutorDetails tutorId={id} />;
}