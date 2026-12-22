// 가짜 API 서버를 켜는 설정이에요. 이 파일은 고치지 않아요.
// npm run dev 를 하면 Next.js와 같이 켜져요.

import { createServer } from "@msw/serve";
import { handlers } from "./handlers";

const PORT = 9090;

createServer(...handlers).listen(PORT, () => {
  console.log(`가짜 API 서버가 켜졌어요: http://localhost:${PORT}`);
});
