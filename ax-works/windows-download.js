async function showWindowsRelease() {
  const repository = 'HY3D-co-ltd/ax.hy3d.kr'
  const options = { cache: 'no-store', credentials: 'omit' }
  const releases = 'https://github.com/' + repository + '/releases'
  const response = await fetch('https://api.github.com/repos/' + repository + '/releases/latest', options)
  if (!response.ok) return

  const release = await response.json()
  const tag = release.tag_name
  const version = /^ax-works-windows-v(\d+\.\d+\.\d+)$/.exec(tag)?.[1]
  if (!version || release.draft || release.prerelease) return

  const filename = 'AX-Works-' + version + '-Windows-x64-Setup.exe'
  const files = release.assets.filter(asset => asset.state === 'uploaded').map(asset => asset.name)
  if (!files.includes(filename)) return

  const base = releases + '/download/' + tag + '/'
  const download = document.getElementById('windows-download')
  download.href = base + filename
  download.textContent = 'Windows x64 설치 파일 다운로드 (' + version + ')'
  document.getElementById('windows-checksum').href = files.includes('SHA256SUMS.txt')
    ? base + 'SHA256SUMS.txt'
    : releases + '/tag/' + tag
}

// Keep the permanent download links when GitHub is unavailable or rate-limited.
showWindowsRelease().catch(() => {})
