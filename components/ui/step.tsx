import { Children, PropsWithChildren } from "react";
import { motion, AnimatePresence } from "framer-motion";

type StepProps = PropsWithChildren<{
  release?: boolean;
  step: number;
}>;

/**
 * @description
 * `Step` 컴포넌트는 다중 단계를 순차적으로 전환하며 애니메이션으로 전환 과정을 자연스럽게 보여줍니다.
 * `step` 인덱스를 변경하면 현재 단계에 해당하는 자식만 렌더링하고 나머지는 애니메이션과 함께 전환됩니다.
 *
 * @param {StepProps} props - 현재 단계 인덱스와 해제 여부 등을 포함한 속성입니다.
 * @returns {JSX.Element | null} 지정된 단계의 콘텐츠를 반환하며 범위를 벗어나면 `null`을 반환합니다.
 *
 * @example
 * <Step step={current}>
 *   <StepOne />
 *   <StepTwo />
 *   <StepThree />
 * </Step>
 */
function Step({ children, release, step }: StepProps) {
  if (release) return children;

  const steps = Children.toArray(children);

  if (step >= steps.length) return null; // 모든 스텝 완료

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step} // 스텝 변경 시 애니메이션 트리거
        initial={step === 0 ? false : { opacity: 0, x: 20 }} // 첫 스텝에서는 initial 비활성화
        animate={{ opacity: 1, x: 0 }} // 애니메이션 종료 상태: 완전 불투명, 원래 위치
        exit={{ opacity: 0, x: -20 }} // 종료 상태: 투명하고 왼쪽으로 이동
        transition={{ duration: 0.3 }} // 애니메이션 지속 시간
      >
        {steps[step]}
      </motion.div>
    </AnimatePresence>
  );
}

export { Step };
