// 과제 2-E 가 고치는 파일이에요.

import { applicants as localApplicants, type Applicant } from "@/data/applicants";

type UseApplicantsResult = {
  applicants: Applicant[];
  isLoading: boolean;
  error: Error | null;
  /** 실패했을 때 다시 불러와요 */
  retry: () => void;
};

export function useApplicants(): UseApplicantsResult {
  // TODO(2-E): 파일의 데이터를 바로 돌려주는 대신 GET /api/applicants 를 불러요.
  //            - useState 로 applicants, isLoading, error 를 관리해요
  //            - useEffect 안에서 apiFetch("/api/applicants") 를 불러요
  //            - 화면 주소의 ?fail=1, ?empty=1 을 API 요청에도 붙여요 (window.location.search)
  //            - retry 를 부르면 다시 불러와요
  return {
    applicants: localApplicants,
    isLoading: false,
    error: null,
    retry: () => {},
  };
}
