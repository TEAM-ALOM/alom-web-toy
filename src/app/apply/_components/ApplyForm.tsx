"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { PARTS } from "@/data/applicants";
import { apiFetch } from "@/lib/api";
import { validateApplication, type ApplicationForm } from "../_utils/validateApplication";

const EMPTY_FORM: ApplicationForm = { name: "", phone: "", part: "", motivation: "" };

const INPUT_STYLE = "w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function ApplyForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  // 한 번이라도 들어갔다 나온 칸. 처음부터 모든 칸에 빨간 글씨가 뜨지 않게 해요
  const [touched, setTouched] = useState<Partial<Record<keyof ApplicationForm, boolean>>>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  // state 는 화면을 다시 그린 뒤에 바뀌어요. ref 는 바로 바뀌어서 아주 빠른 연속 클릭도 막아요
  const isSubmittingRef = useRef(false);

  const errors = validateApplication(form);
  const isValid = Object.keys(errors).length === 0;
  const isSubmitting = status === "submitting";

  function updateField(field: keyof ApplicationForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function touchField(field: keyof ApplicationForm) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // 폼을 제출할 때 새로고침되는 걸 막아요
    if (!isValid || isSubmittingRef.current) return;

    isSubmittingRef.current = true;
    setStatus("submitting");

    try {
      await apiFetch("/api/applications", { method: "POST", body: JSON.stringify(form) });
      setStatus("success");
    } catch {
      setStatus("error"); // form 은 건드리지 않아서 입력한 내용이 남아요
    } finally {
      isSubmittingRef.current = false;
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-xl border border-green-200 bg-green-50 p-6">
        <h2 className="text-lg font-semibold text-green-800">제출 완료</h2>
        <p className="mt-1 text-sm text-green-700">{form.name}님, 지원해 주셔서 고마워요.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-md">
      {/* 제출하는 동안에는 모든 칸과 버튼이 한꺼번에 비활성화돼요 */}
      <fieldset disabled={isSubmitting} className="flex flex-col gap-5">
        <Field label="이름" error={touched.name && errors.name}>
          <input
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            onBlur={() => touchField("name")}
            className={INPUT_STYLE}
          />
        </Field>

        <Field label="전화번호" error={touched.phone && errors.phone}>
          <input
            type="tel"
            placeholder="010-0000-0000"
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            onBlur={() => touchField("phone")}
            className={INPUT_STYLE}
          />
        </Field>

        <Field label="지원 파트" error={touched.part && errors.part}>
          <select
            value={form.part}
            onChange={(event) => updateField("part", event.target.value)}
            onBlur={() => touchField("part")}
            className={INPUT_STYLE}
          >
            <option value="">골라 주세요</option>
            {PARTS.map((part) => (
              <option key={part} value={part}>
                {part}
              </option>
            ))}
          </select>
        </Field>

        <Field label="지원 동기" error={touched.motivation && errors.motivation}>
          <textarea
            rows={4}
            value={form.motivation}
            onChange={(event) => updateField("motivation", event.target.value)}
            onBlur={() => touchField("motivation")}
            className={INPUT_STYLE}
          />
        </Field>

        {status === "error" && (
          <p role="alert" className="text-sm text-red-600">
            제출하지 못했어요. 다시 시도해 주세요
          </p>
        )}

        <button
          type="submit"
          disabled={!isValid}
          className="rounded-lg bg-neutral-900 py-2.5 text-sm font-medium text-white disabled:bg-neutral-300"
        >
          {isSubmitting ? "제출 중..." : "제출하기"}
        </button>
      </fieldset>
    </form>
  );
}

type FieldProps = {
  label: string;
  error?: string | false;
  children: ReactNode;
};

function Field({ label, error, children }: FieldProps) {
  return (
    <div>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        {label}
        {children}
      </label>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
