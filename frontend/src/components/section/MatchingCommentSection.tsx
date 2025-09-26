export function personalizeInfo(
  info: string,
  userAName: string,
  userBName: string
) {
  if (!info) return "";

  let out = info;

  const replaceLabel = (labelPattern: RegExp, name: string) => {

    // 항상 '<닉네임>님은' 으로 치환
    out = out.replace(
      new RegExp(`${labelPattern.source}(?:은|는|이|가|을|를|와|과|로|으로)?`, "g"),
      `${name}님은`
    );
  };

  // '사용자 A' / '사용자A' 모두 대응
  replaceLabel(/사용자\s*A/, userAName);
  replaceLabel(/사용자\s*B/, userBName);

  return out;
}
