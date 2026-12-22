// 과제 2-D 가 고치는 파일이에요.

import type { ApplicantFilterValue } from "../_utils/filterApplicants";

type ApplicantFilterProps = {
  value: ApplicantFilterValue;
  onChange: (next: ApplicantFilterValue) => void;
};

export function ApplicantFilter(_props: ApplicantFilterProps) {
  // TODO(2-D): 이름 검색 입력칸과 파트 선택을 만들어요.
  //            _props 를 { value, onChange } 로 바꾸고,
  //            입력이 바뀔 때마다 onChange({ ...value, keyword: 새 값 }) 처럼 알려 줘요.
  return null;
}
