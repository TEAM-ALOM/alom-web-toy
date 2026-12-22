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
  _filter: ApplicantFilterValue,
): Applicant[] {
  // TODO(2-D): 이름에 keyword 가 들어 있고, part 가 맞는 지원자만 남겨요.
  //            _filter 를 filter 로 바꿔서 써요.
  return applicants;
}
