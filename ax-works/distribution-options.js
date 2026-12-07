// 등록 완료 전에는 실행 불가능한 Store 링크나 winget 명령을 설치 경로처럼 광고하지 않는다.
const status = document.getElementById('download-status')
const options = document.createElement('section')
options.setAttribute('aria-label', '다른 설치 방법')
options.className = 'ax-intro'
options.innerHTML = `<div class="wrap">
  <h2>다른 설치 방법 (등록 준비 중)</h2>
  <p>Microsoft Store판은 심사 준비 중입니다. 등록 후 이곳에 Store 설치 버튼을 제공합니다.
  Store 등록으로 기존 웹 EXE의 서명 상태가 바뀌지는 않습니다.</p>
  <p>winget 등록도 준비 중입니다. 아래 명령은 등록 완료 후 사용할 수 있습니다.</p>
  <p><code>winget install --id HY3D.AXWorks --exact --source winget</code>
  <button type="button" id="copy-winget" disabled>등록 후 복사 가능</button></p>
  <p>winget은 설치 파일 해시를 검사하지만 Windows·회사 보안 정책에 따른 경고가 없음을 보장하지 않습니다.
  Store나 winget이 차단된 회사 PC는 IT 관리자에게 설치 허용을 요청해 주세요.
  지금은 위의 EXE 다운로드와 SHA-256 확인 경로를 이용할 수 있습니다.</p>
</div>`
status?.closest('.hero')?.insertAdjacentElement('afterend', options)

// 첫 winget-pkgs 등록·공개 설치 검증 후 enabled로 바꿀 때 사용할 복사 동작.
document.getElementById('copy-winget')?.addEventListener('click', async (event) => {
  const button = event.currentTarget
  try {
    await navigator.clipboard.writeText('winget install --id HY3D.AXWorks --exact --source winget')
    button.textContent = '복사했습니다'
  } catch {
    button.textContent = '위 명령을 직접 복사해 주세요'
  }
})
