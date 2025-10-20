import { Children, PropsWithChildren } from "react";
import { motion, AnimatePresence } from "framer-motion";

type StepProps = PropsWithChildren<{
  release?: boolean;
  step: number;
}>;

/**
 * Step 컴포넌트
 * @param {ReactElement[]} [children] - 자식 컴포넌트
 * @param {boolean} [release] - 릴리즈 모드
 * @param {number} step - 현재 스텝 번호
 * @returns {JSX.Element} Step 컴포넌트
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
