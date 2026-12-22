// 과제 1-2 에서 쓰는 핸들러예요. 이미 완성돼 있어요.

import { delay, http, HttpResponse } from "msw";
import { club } from "@/data/club";

export const clubHandlers = [
  http.get("/api/club", async () => {
    await delay(1000); // 1초 늦게 응답
    return HttpResponse.json(club);
  }),
];
