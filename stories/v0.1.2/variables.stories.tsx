import { useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import "@hk/weave-ui_v0_1_2/globals.css";
import { clipboard } from "@/lib";
import { Toaster, toast, Button } from "@hk/weave-ui_v0_1_2";

export default { title: "v0.1.2/CSS Variables" } satisfies Meta;

type VarRow = { name: string; value: string; isColor: boolean; hex?: string };

/** 모든 커스텀 프로퍼티 이름 수집 */
function collectVarNames(): string[] {
  const names = new Set<string>();
  const addFromStyle = (s: CSSStyleDeclaration) => {
    for (let i = 0; i < s.length; i++) {
      const prop = s[i];
      if (prop?.startsWith("--")) names.add(prop);
    }
  };
  const visit = (sheet: CSSStyleSheet) => {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      return;
    }
    for (const r of Array.from(rules)) {
      if (r instanceof CSSStyleRule) addFromStyle(r.style);
      else if (r instanceof CSSImportRule) {
        try {
          r.styleSheet && visit(r.styleSheet as CSSStyleSheet);
        } catch {}
      } else if ((r as any).cssRules) {
        for (const inner of Array.from((r as any).cssRules as CSSRuleList)) {
          if (inner instanceof CSSStyleRule) addFromStyle(inner.style);
        }
      }
    }
  };
  Array.from(document.styleSheets).forEach(visit);
  return Array.from(names).sort();
}
function oklchToHex(oklchStr: string): string | null {
  // oklch(0.708 0 0) 또는 oklch(67.64% 0.00008 271.152)
  const str = oklchStr.match(/oklch\(\s*([\d.]+)%?\s+([\d.]+)\s+([\d.]+)\s*\)/);
  if (!str) return null;

  let [_, Lp, Cp, Hp] = str;
  // 퍼센트가 없으면 그대로 0~1, 있으면 0~100
  const L = parseFloat(Lp) > 1 ? parseFloat(Lp) / 100 : parseFloat(Lp);
  const C = parseFloat(Cp);
  const H = parseFloat(Hp) * (Math.PI / 180);

  const a = C * Math.cos(H);
  const b = C * Math.sin(H);

  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;

  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;

  let r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  let g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  let b2 = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;

  r = Math.min(Math.max(0, r), 1);
  g = Math.min(Math.max(0, g), 1);
  b2 = Math.min(Math.max(0, b2), 1);

  const toHex = (n: number) =>
    Math.round(n * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b2)}`.toUpperCase();
}

/** 현재 테마 기준 값 읽기 */
function readCurrentValues(
  varNames: string[]
): { name: string; value: string }[] {
  const cs = getComputedStyle(document.documentElement);
  return varNames
    .map((name) => ({ name, value: cs.getPropertyValue(name).trim() }))
    .filter((v) => v.value); // 빈 값 제거
}

/** 값이 ‘색’인지 판별하고 HEX(알파 포함)로 변환 */
function analyzeColor(value: string): { isColor: boolean; hex?: string } {
  // gradient, url 등은 무시
  if (/gradient|url\(/i.test(value)) return { isColor: false };

  // var(--foo) 등은 여기선 이미 해석됨
  if (!CSS.supports("color", value)) return { isColor: false };

  const el = document.createElement("div");
  el.style.color = value;
  document.body.appendChild(el);
  const computed = getComputedStyle(el).color.trim();
  el.remove();

  // ✅ OKLCH/LAB/HSL 등도 포함
  const colorLike = /^(rgb|oklch|lab|hsl|lch)/i.test(computed);
  if (!colorLike) return { isColor: false };

  // oklch 그대로면, 브라우저가 아직 RGB로 못 변환한 상태 — 그냥 그대로 써도 프리뷰 가능
  if (/^oklch/i.test(computed)) {
    return { isColor: true, hex: oklchToHex(computed) ?? "unknown" };
  }

  // 나머지는 rgba → hex
  const m = computed.match(
    /^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)$/
  );
  if (!m) {
    // 혹시 CSS4 공백 구분 포맷 지원
    const n = computed.match(
      /^rgba?\(\s*(\d+)\s+(\d+)\s+(\d+)(?:\s*\/\s*([0-9.]+))?\s*\)$/
    );
    if (!n) return { isColor: true, hex: computed }; // 변환은 안되지만 컬러는 맞음
    return rgbaToHex(+n[1], +n[2], +n[3], n[4] ? parseFloat(n[4]) : 1);
  }

  return rgbaToHex(+m[1], +m[2], +m[3], m[4] ? parseFloat(m[4]) : 1);
}

function rgbaToHex(r: number, g: number, b: number, a = 1) {
  const toHex = (n: number) => n.toString(16).padStart(2, "0");
  const hex =
    a === 1
      ? `#${toHex(r)}${toHex(g)}${toHex(b)}`
      : `#${toHex(r)}${toHex(g)}${toHex(b)}${toHex(Math.round(a * 255))}`;
  return { isColor: true, hex: hex.toUpperCase() };
}

function useCssVarsRows(forceDark = false) {
  const [rows, setRows] = useState<VarRow[]>([]);
  useEffect(() => {
    if (forceDark) document.documentElement.classList.add("dark");
    const names = collectVarNames();
    const values = readCurrentValues(names);
    const analyzed = values.map(({ name, value }) => {
      const { isColor, hex } = analyzeColor(value);
      return { name, value, isColor, hex };
    });
    setRows(analyzed);
    return () => {
      if (forceDark) document.documentElement.classList.remove("dark");
    };
  }, [forceDark]);
  return rows;
}

/** 공용 테이블 */
function VarsTable({ rows }: { rows: VarRow[] }) {
  const handleClick = (e: React.MouseEvent) => {
    const target = e.target;
    if (target instanceof HTMLElement) {
      const hex = target.dataset.hex;

      if (hex) {
        clipboard(hex);
        toast(`${hex}를 클립보드에 복사했습니다.`);
      }
    }
  };
  return (
    <>
      <table
        style={{
          borderCollapse: "collapse",
          fontFamily: "ui-monospace, Menlo, Consolas, monospace",
          width: "100%",
        }}
      >
        <thead>
          <tr>
            <th
              style={{
                borderBottom: "1px solid #ddd",
                textAlign: "left",
                padding: 8,
              }}
            >
              Variable
            </th>
            <th
              style={{
                borderBottom: "1px solid #ddd",
                textAlign: "left",
                padding: 8,
              }}
            >
              Value
            </th>
            <th
              style={{
                borderBottom: "1px solid #ddd",
                textAlign: "left",
                padding: 8,
              }}
            >
              Hex / Preview
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((v) => (
            <tr key={v.name}>
              <td style={{ padding: 8 }}>{v.name}</td>
              <td style={{ padding: 8 }}>{v.value}</td>
              <td
                style={{
                  padding: 8,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                {v.isColor ? (
                  <Button
                    className="*:pointer-events-none"
                    data-hex={v.hex}
                    onClick={handleClick}
                  >
                    <code>{v.hex}</code>
                    <span
                      title={v.hex}
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 4,
                        border: "1px solid #ccc",
                        background: v.value, // 원래 값으로 미리보기
                      }}
                    />
                  </Button>
                ) : (
                  <span style={{ opacity: 0.6 }}>—</span> // 컬러가 아니면 썸네일 없음
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Toaster />
    </>
  );
}

export const Variables: StoryObj = {
  render: () => <VarsTable rows={useCssVarsRows(false)} />,
};

export const Dark: StoryObj = {
  render: () => <VarsTable rows={useCssVarsRows(true)} />,
};
