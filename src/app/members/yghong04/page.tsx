import { apiFetch } from "@/lib/api";
import type { Club } from "@/data/club";
export default async function HongyounggiPage() {
  const club = await apiFetch<Club>("/api/club");
  return (
    <div>
      <article className="max-w-md rounded-2xl border border-neutral-200 p-6 shadow-sm">
        <p className="text-sm font-medium text-blue-600">웹 · 주니어</p>
        <h1 className="mt-1 text-2xl font-bold">홍영기</h1>

        <dl className="mt-6 flex flex-col gap-4 text-sm">
          <div>
            <dt className="text-neutral-500">요즘 빠져 있는 것</dt>
            <dd className="mt-1">밴드, 콘서트</dd>
          </div>
          <div>
            <dt className="text-neutral-500">이번 프로젝트에서 해 보고 싶은 것</dt>
            <dd className="mt-1">시키는 일 열심히 하기</dd>
          </div>
        </dl>
      </article>
      <section className="mt-4 max-w-md rounded-2xl bg-neutral-50 p-6 text-sm">
      <h2 className="font-semibold">동아리 정보</h2>
      <p className="mt-2">{club.school} {club.name}</p>
      <p className="mt-1 text-neutral-500">1차 출시일 {club.releaseDate}</p>
      </section>
    </div>
  );
}