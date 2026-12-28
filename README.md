# 산불 도움길 / Wildfire Help Finder

산불 피해자, 소방관, 소방관 가족에게 도움 기관을 안내하는 민간 웹사이트입니다. 정부 사이트가 아닙니다.

- `index.html`: 원본 (내용과 디자인은 여기서 고칩니다)
- `docs/`: 공개되는 파일 (직접 고치지 않습니다)
- `gh-pages` 브랜치: 실제로 공개되는 사본. `docs/`를 고친 뒤 `git subtree split --prefix=docs -b gh-pages`로 갱신해 올립니다.
- 다시 만들기: `node build.js https://wildfirehelpfinder.com` (Playwright 필요)
