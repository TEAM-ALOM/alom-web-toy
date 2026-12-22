// 과제 2-E 가 고치는 파일이에요.

export function ApplicantListLoading() {
  // TODO(2-E): "불러오는 중..." 또는 회색 상자를 보여 줘요.
  return null;
}

type ApplicantListErrorProps = {
  onRetry: () => void;
};

export function ApplicantListError(_props: ApplicantListErrorProps) {
  // TODO(2-E): "목록을 불러오지 못했어요" 와 다시 시도 버튼을 보여 줘요.
  //            _props 를 { onRetry } 로 바꾸고, 버튼을 누르면 onRetry() 를 불러요.
  return null;
}
