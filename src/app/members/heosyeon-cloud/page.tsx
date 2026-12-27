const PARTS = ["기획", "디자인", "웹"];

export default function HeosyeonCloudPage() {
  return (
    <article className="max-w-md rounded-2xl border border-neutral-200 p-6 shadow-sm">
      <h1 className="text-2xl font-bold">박서현</h1>

      <ul className="mt-3 flex gap-2">
        {PARTS.map((part) => (
          <li
            key={part}
            className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
          >
            {part}
          </li>
        ))}
      </ul>

      <dl className="mt-6 flex flex-col gap-4 text-sm">
        <div>
          <dt className="text-neutral-500">이번 프로젝트에서 해 보고 싶은 것</dt>
          <dd className="mt-1">
            기획서부터 화면 디자인, 웹 구현까지 기능 하나를 처음부터 끝까지 이어서 만들어 보기
          </dd>
        </div>
      </dl>
    </article>
  );
}
