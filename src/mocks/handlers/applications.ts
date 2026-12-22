// 과제 2-C 가 고치는 파일이에요.

import type { RequestHandler } from "msw";

export const applicationHandlers: RequestHandler[] = [
  // TODO(2-C): POST /api/applications 핸들러를 만들어요.
  //            1초 늦게 응답하고, 보낸 이름이 "에러" 면 500 에러를 돌려줘요.
  //            힌트: 보낸 내용은 await request.json() 으로 꺼내요.
];
