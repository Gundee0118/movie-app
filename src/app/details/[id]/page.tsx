import { Detail } from "@/app/_components/Detail";

export interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

const DetailPage = async ({ params }: PageProps) => {
  const { id } = await params;

  return (
    <div className="">
      <Detail movieId={id} />
    </div>
  );
};
export default DetailPage;
