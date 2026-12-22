// 과제 2-A 가 고치는 파일이에요.

import type { ApplicantStatus } from "@/data/applicants";

type StatusBadgeProps = {
  status: ApplicantStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  // TODO(2-A): 상태마다 색이 다른 배지로 꾸며요. (서류 검토 / 합격 / 불합격)
  return <span>{status}</span>;
}
