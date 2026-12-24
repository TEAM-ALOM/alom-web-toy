// 과제 1-1 예시예요. 이 파일을 src/app/members/<내 GitHub 아이디>/page.tsx 로 복사해서 시작해요.
import { apiFetch } from "@/lib/api";
import type { Club } from "@/data/club";

export default async function zeus0325Page() {
  const club = await apiFetch<Club>("/api/club")
  return (
    <article className="max-w-md rounded-2xl border border-neutral-200 p-6 shadow-sm">
      <p className="text-sm font-medium text-blue-600">웹</p>
      <h1 className="mt-1 text-2xl font-bold">이재우</h1>

      <dl className="mt-6 flex flex-col gap-4 text-sm">
        <div>
          <dt className="text-neutral-500">요즘 빠져 있는 것</dt>
          <dd className="mt-1">gta6</dd>
        </div>
        <div>
          <dt className="text-neutral-500">이번 프로젝트에서 해 보고 싶은 것</dt>
          <dd className="mt-1">웹 스쿼드 모두가 첫 PR부터 출시까지 함께 가기</dd>
        </div>
      </dl>
      <section className="mt-6 rounded-xl bg-blue-50 p-4">
  <h2 className="font-bold">동아리 정보</h2>
  <p>동아리 이름: {club.name}</p>
  <p>1차 출시일: {club.releaseDate}</p>
</section>
    </article>
  );
}
