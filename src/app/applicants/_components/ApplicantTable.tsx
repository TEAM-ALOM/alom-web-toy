// 과제 2-A 가 고치는 파일이에요.
"use client";
import type { Applicant } from "@/data/applicants";
import { StatusBadge } from "./StatusBadge";
import { useRouter } from "next/navigation";

type ApplicantTableProps = {
  applicants: Applicant[];
};

export function ApplicantTable({ applicants }: ApplicantTableProps) {
  const router = useRouter();

  if (applicants.length === 0) {
    return <p>아직 지원자가 없어요</p>;
  }
  // TODO(2-A): 이름·파트·지원일·상태를 표(<table>)로 보여 줘요.
  //            상태는 StatusBadge 로 보여 주고, 줄을 누르면 /applicants/[id] 로 이동해요.
  //            목록이 비어 있으면 "아직 지원자가 없어요" 를 보여 줘요.
  return (
    <table className="w-full text-left">
      <thead>
        <tr>
          <th>이름</th>
          <th>파트</th>
          <th>지원일</th>
          <th>상태</th>
        </tr>
      </thead>
      <tbody>
        {applicants.map((applicant) => (
          <tr
            key={applicant.id}
            onClick={() => router.push(`/applicants/${applicant.id}`)}
            className="cursor-pointer hover:bg-gray-100"
          >
            <td>{applicant.name}</td>
            <td>{applicant.part}</td>
            <td>{applicant.appliedAt}</td>
            <td>
              <StatusBadge status={applicant.status} />
            </td>
          </tr>
        ))}
      </tbody>


    </table>
  );
}
