// 과제 2-A 가 고치는 파일이에요.

import type { Applicant } from "@/data/applicants";

type ApplicantTableProps = {
  applicants: Applicant[];
};

export function ApplicantTable({ applicants }: ApplicantTableProps) {
  // TODO(2-A): 이름·파트·지원일·상태를 표(<table>)로 보여 줘요.
  //            상태는 StatusBadge 로 보여 주고, 줄을 누르면 /applicants/[id] 로 이동해요.
  //            목록이 비어 있으면 "아직 지원자가 없어요" 를 보여 줘요.
  return (
    <ul className="flex flex-col gap-1">
      {applicants.map((applicant) => (
        <li key={applicant.id}>{applicant.name}</li>
      ))}
    </ul>
  );
}
