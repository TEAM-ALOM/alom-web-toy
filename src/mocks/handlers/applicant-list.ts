// 과제 2-E 가 고치는 파일이에요.

import { delay, http, HttpResponse } from "msw";
import { applicants } from "@/data/applicants";

export const applicantListHandlers = [
  http.get("/api/applicants", async () => {
    await delay(1000);

    // TODO(2-E): 요청 주소에 ?fail=1 이 있으면 매번 500 에러를,
    //            ?empty=1 이 있으면 빈 배열을 돌려주게 해요.
    //            힌트: 핸들러 인자에서 request 를 꺼내 new URL(request.url).searchParams 를 봐요.

    return HttpResponse.json(applicants);
  }),
];
