// 과제 2-D 가 고치는 파일이에요.

import type { Applicant, Part } from "@/data/applicants";

export type ApplicantFilterValue = {
  /** 이름 검색어 */
  keyword: string;
  /** 보고 싶은 파트. "전체"면 거르지 않아요 */
  part: Part | "전체";
};

export const INITIAL_FILTER: ApplicantFilterValue = { keyword: "", part: "전체" };

export function filterApplicants(
  applicants: Applicant[],
  filter: ApplicantFilterValue,
): Applicant[] {
  const keyword = filter.keyword.trim();

  return applicants.filter((applicant) => {
    const matchesKeyword = applicant.name.includes(keyword);
    const matchesPart = filter.part === "전체" || applicant.part === filter.part;
    return matchesKeyword && matchesPart;
  });
}
