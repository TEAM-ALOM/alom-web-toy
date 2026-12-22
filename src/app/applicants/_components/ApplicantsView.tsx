"use client";

// 목록 화면의 부품을 이어 붙이는 파일이에요. 이 파일은 고치지 않아요.
// 각 부품은 과제마다 다른 파일이라, 동시에 작업해도 겹치지 않아요.

import { useState } from "react";
import { useApplicants } from "../_hooks/useApplicants";
import {
  filterApplicants,
  INITIAL_FILTER,
  type ApplicantFilterValue,
} from "../_utils/filterApplicants";
import { ApplicantFilter } from "./ApplicantFilter";
import { ApplicantListError, ApplicantListLoading } from "./ApplicantListStatus";
import { ApplicantTable } from "./ApplicantTable";

export function ApplicantsView() {
  const { applicants, isLoading, error, retry } = useApplicants(); // 2-E
  const [filter, setFilter] = useState<ApplicantFilterValue>(INITIAL_FILTER);
  const visibleApplicants = filterApplicants(applicants, filter); // 2-D

  return (
    <div className="flex flex-col gap-4">
      <ApplicantFilter value={filter} onChange={setFilter} />
      {isLoading ? (
        <ApplicantListLoading />
      ) : error ? (
        <ApplicantListError onRetry={retry} />
      ) : (
        <ApplicantTable applicants={visibleApplicants} /> // 2-A
      )}
    </div>
  );
}
