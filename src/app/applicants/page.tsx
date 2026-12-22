// 지원자 목록 화면이에요. 부품을 이어 붙이기만 하고, 이 파일은 고치지 않아요.

import { Suspense } from "react";
import { PageTitle } from "@/components/PageTitle";
import { ApplicantsView } from "./_components/ApplicantsView";

export default function ApplicantsPage() {
  return (
    <div>
      <PageTitle title="지원자 목록" description="가짜 지원자 데이터예요." />
      <Suspense fallback={null}>
        <ApplicantsView />
      </Suspense>
    </div>
  );
}
