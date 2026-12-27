// 과제 2-C 가 고치는 파일이에요.

import { delay, http, HttpResponse } from "msw";

export const applicationHandlers = [
  http.post<never, { name: string }>("/api/applications", async ({ request }) => {
    const application = await request.json();
    await delay(1000); // 1초 늦게 응답

    if (application.name === "에러") {
      return HttpResponse.json({ message: "제출하지 못했어요" }, { status: 500 });
    }

    return HttpResponse.json({ message: "제출 완료" }, { status: 201 });
  }),
];
