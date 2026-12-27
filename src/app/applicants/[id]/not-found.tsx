import Link from "next/link";

export default function ApplicantNotFound() {
  return (
    <div>
      <h1 className="text-lg font-semibold">지원자를 찾을 수 없어요</h1>
      <Link href="/applicants" className="mt-3 inline-block text-sm text-blue-600 hover:underline">
        목록으로 돌아가기
      </Link>
    </div>
  );
}
