// 과제 2-C 가 고치는 파일이에요. apply/ 폴더 안에서 파일을 자유롭게 나눠도 돼요.

import { PageTitle } from "@/components/PageTitle";

export default function ApplyPage() {
  // TODO(2-C): 지원서 폼을 만들어요. useState 를 쓰려면 폼을 "use client" 컴포넌트로 따로 빼요.
  return (
    <div>
      <PageTitle title="지원서 작성" description="과제 2-C에서 이 화면을 만들어요." />
    </div>
  );
}
