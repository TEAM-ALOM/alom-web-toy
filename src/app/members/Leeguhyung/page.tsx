import type { Club } from "@/data/club";
import { apiFetch } from "@/lib/api";

export default async function LeeguhyungPage() {
  const club = await apiFetch<Club>("/api/club");

  return (
    <article className="max-w-md rounded-2xl border border-neutral-200 p-6 shadow-sm">
      <p className="text-sm font-medium text-blue-600">웹</p>
      <h1 className="mt-1 text-2xl font-bold">이규형</h1>

      <dl className="mt-6 flex flex-col gap-4 text-sm">
        <div>
          <dt className="text-neutral-500">소개</dt>
          <dd className="mt-1">세종대학교 컴퓨터공학과, 지금 앱 개발 및 쇼핑몰 개발 중</dd>
        </div>
        <div>
          <dt className="text-neutral-500">요즘 빠져 있는 것</dt>
          <dd className="mt-1">사람들과 협업하기</dd>
        </div>
        <div>
          <dt className="text-neutral-500">좋아하는 것</dt>
          <dd className="mt-1">LP 듣기</dd>
        </div>
      </dl>

      <section className="mt-6 rounded-xl bg-blue-50 p-4 text-sm">
        <h2 className="font-bold">동아리 정보</h2>
        <p className="mt-2">동아리 이름: {club.name}</p>
        <p className="mt-1">1차 출시일: {club.releaseDate}</p>
      </section>
    </article>
  );
}
