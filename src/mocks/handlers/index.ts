// 과제별 핸들러를 모아요. 이 파일은 고치지 않아요.
// 새 핸들러는 각자 맡은 과제 파일에 추가해요.

import { applicantDetailHandlers } from "./applicant-detail";
import { applicantListHandlers } from "./applicant-list";
import { applicationHandlers } from "./applications";
import { clubHandlers } from "./club";

export const handlers = [
  ...clubHandlers,
  ...applicantListHandlers,
  ...applicantDetailHandlers,
  ...applicationHandlers,
];
