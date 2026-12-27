// 과제 2-D 가 고치는 파일이에요.

import { PARTS } from "@/data/applicants";
import type { ApplicantFilterValue } from "../_utils/filterApplicants";

const PART_OPTIONS = ["전체", ...PARTS] as const;

type ApplicantFilterProps = {
  value: ApplicantFilterValue;
  onChange: (next: ApplicantFilterValue) => void;
};

export function ApplicantFilter({ value, onChange }: ApplicantFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="search"
        aria-label="이름으로 검색"
        placeholder="이름으로 검색"
        value={value.keyword}
        onChange={(event) => onChange({ ...value, keyword: event.target.value })}
        className="w-60 rounded-lg border border-neutral-300 px-3 py-2 text-sm"
      />

      <div role="group" aria-label="파트로 거르기" className="flex flex-wrap gap-2">
        {PART_OPTIONS.map((part) => {
          const isSelected = part === value.part;

          return (
            <button
              key={part}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onChange({ ...value, part })}
              className={`rounded-full px-3 py-1.5 text-sm ${
                isSelected
                  ? "bg-neutral-900 text-white"
                  : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
              }`}
            >
              {part}
            </button>
          );
        })}
      </div>
    </div>
  );
}
