# `stories/assets/`

Storybook에서 사용하는 정적 자산(이미지, JSON, SVG 등)을 보관하는 폴더입니다. `stories/head/**`에서 상대 경로로 참조하며, `bun run snapshot` 실행 시 각 버전 디렉터리(`stories/v*`)에도 동일한 구조로 복사됩니다.

## 사용 예시

```tsx
import hero from "../../assets/hero.png";
```

1. `stories/assets/hero.png` 추가
2. 스토리에서는 `../../assets/hero.png` 형태로 불러오기
3. 스냅샷 시 자동으로 버전 폴더에 포함

정적 자산이 더 이상 필요하지 않으면 해당 버전에서 삭제하고 스냅샷을 다시 생성해 주세요.
