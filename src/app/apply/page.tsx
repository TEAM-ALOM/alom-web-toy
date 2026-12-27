// 과제 2-C 가 고치는 파일이에요. apply/ 폴더 안에서 파일을 자유롭게 나눠도 돼요.

import { PageTitle } from "@/components/PageTitle";
import { ApplyForm } from "./_components/ApplyForm";

export default function ApplyPage() {
  return (
    <div>
      <PageTitle title="지원서 작성" description="가짜 지원서예요. 실제 정보는 넣지 마세요." />
      <ApplyForm />
    </div>
  );
}
