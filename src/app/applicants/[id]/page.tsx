import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/PageTitle";
import type { Applicant } from "@/data/applicants";
import { ApiError, apiFetch } from "@/lib/api";
import { StatusBadge } from "../_components/StatusBadge";

async function getApplicant(id: string) {
  try {
    return await apiFetch<Applicant>(`/api/applicants/${id}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    throw error;
  }
}

export default async function ApplicantDetailPage({ params }: PageProps<"/applicants/[id]">) {
  const { id } = await params;
  const applicant = await getApplicant(id);

  return (
    <div>
      <Link href="/applicants" className="text-sm text-neutral-500 hover:text-neutral-900">
        ← 목록으로
      </Link>

      <div className="mt-6">
        <PageTitle title={applicant.name} description={`${applicant.part} 파트 지원자`} />
      </div>

      <dl className="grid gap-6 rounded-xl border border-neutral-200 p-6 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-neutral-500">상태</dt>
          <dd className="mt-1">
            <StatusBadge status={applicant.status} />
          </dd>
        </div>
        <div>
          <dt className="text-neutral-500">지원일</dt>
          <dd className="mt-1">{applicant.appliedAt}</dd>
        </div>
        <div>
          <dt className="text-neutral-500">전화번호</dt>
          <dd className="mt-1">{applicant.phone}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-neutral-500">지원 동기</dt>
          <dd className="mt-1">{applicant.motivation}</dd>
        </div>
      </dl>
    </div>
  );
}
