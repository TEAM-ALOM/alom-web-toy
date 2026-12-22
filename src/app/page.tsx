import { readdirSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { PageTitle } from "@/components/PageTitle";

// src/app/members 아래 폴더 이름(= GitHub 아이디)을 모아요.
// 과제 1-1 PR이 합쳐지면 여기에 저절로 이름이 생겨요.
function getMemberIds() {
  const membersDir = path.join(process.cwd(), "src/app/members");
  return readdirSync(membersDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
    .map((entry) => entry.name);
}

const TASKS = [
  { href: "/applicants", label: "지원자 목록", tasks: "2-A, 2-D, 2-E" },
  { href: "/applicants/1", label: "지원자 상세", tasks: "2-B" },
  { href: "/apply", label: "지원서 작성", tasks: "2-C" },
];

export default function HomePage() {
  const memberIds = getMemberIds();

  return (
    <div className="flex flex-col gap-10">
      <PageTitle
        title="alom-web-toy"
        description="디자인이 나오기 전까지 같이 연습하는 저장소예요. 과제는 README에 있어요."
      />

      <section>
        <h2 className="mb-3 text-lg font-semibold">과제 1. 웹 스쿼드 소개</h2>
        <ul className="flex flex-wrap gap-2">
          {memberIds.map((id) => (
            <li key={id}>
              <Link
                href={`/members/${id}`}
                className="block rounded-full border border-neutral-200 px-4 py-2 text-sm hover:bg-neutral-50"
              >
                {id}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">과제 2. 미니 지원 관리</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {TASKS.map((task) => (
            <li key={task.href}>
              <Link
                href={task.href}
                className="block rounded-xl border border-neutral-200 p-4 hover:bg-neutral-50"
              >
                <p className="font-medium">{task.label}</p>
                <p className="mt-1 text-xs text-neutral-500">과제 {task.tasks}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
