// 과제 2-B 가 고치는 파일이에요.

import { PageTitle } from "@/components/PageTitle";

export default async function ApplicantDetailPage({ params }: PageProps<"/applicants/[id]">) {
  const { id } = await params;

  // TODO(2-B): apiFetch(`/api/applicants/${id}`) 로 지원자 한 명을 받아 모든 정보를 보여 줘요.
  //            404 에러(ApiError 의 status 가 404)면 notFound() 를 불러요.
  return (
    <div>
      <PageTitle title={`지원자 #${id}`} description="과제 2-B에서 이 화면을 만들어요." />
    </div>
  );
}
