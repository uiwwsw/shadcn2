import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
  Button,
} from "@uiwwsw/shadcn2";
import "@uiwwsw/shadcn2/globals.css";

const meta = {
  title: "components/Dialog",
  component: DialogContent, // 실제 렌더는 Root+Trigger+Content 조합
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "다이얼로그는 루트, 트리거, 콘텐츠 조합으로 모달 대화 상자를 구성하며 헤더와 푸터 영역을 자유롭게 구성할 수 있습니다.",
      },
    },
  },
} satisfies Meta<typeof DialogContent>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 유틸: 동일 레이아웃으로 여러 예시 구성 */
function DemoFrame({ children }: { children: React.ReactNode }) {
  return <div style={{ display: "flex", gap: 12 }}>{children}</div>;
}

/** 1) 기본 */
export const Basic: Story = {
  render: () => (
    <DemoFrame>
      <Dialog>
        <DialogTrigger>Open dialog</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Basic dialog</DialogTitle>
            <DialogDescription>
              간단한 설명을 여기에 적습니다.
            </DialogDescription>
          </DialogHeader>
          <p className="text-sm">
            컨텐츠 영역입니다. 원하는 컴포넌트를 자유롭게 배치하세요.
          </p>
          <DialogFooter>
            <DialogClose>Close</DialogClose>
            <Button>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DemoFrame>
  ),
};

/** 2) Header/Footer 구분 + 액션 버튼들 */
export const WithHeaderFooter: Story = {
  render: () => (
    <DemoFrame>
      <Dialog>
        <DialogTrigger>Edit profile</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>프로필 수정</DialogTitle>
            <DialogDescription>변경 사항을 저장하세요.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3">
            <label className="grid gap-1 text-sm">
              <span>닉네임</span>
              <input
                className="border rounded px-2 py-1"
                defaultValue="uiwwsw"
              />
            </label>
            <label className="grid gap-1 text-sm">
              <span>상태메시지</span>
              <input
                className="border rounded px-2 py-1"
                placeholder="안녕하세요"
              />
            </label>
          </div>
          <DialogFooter>
            <DialogClose>취소</DialogClose>
            <Button>저장</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DemoFrame>
  ),
};

/** 3) Controlled (외부 상태로 열기/닫기) */
export const Controlled: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <DemoFrame>
        <Button onClick={() => setOpen(true)}>Open (controlled)</Button>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Controlled dialog</DialogTitle>
              <DialogDescription>외부 상태로 제어합니다.</DialogDescription>
            </DialogHeader>
            <p className="text-sm">onOpenChange로 닫을 수 있습니다.</p>
            <DialogFooter>
              <DialogClose>닫기</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DemoFrame>
    );
  },
};

/** 4) 긴 컨텐츠 스크롤 */
export const LongContent: Story = {
  render: () => (
    <DemoFrame>
      <Dialog>
        <DialogTrigger>Open long dialog</DialogTrigger>
        <DialogContent className="max-h-[80vh] overflow-auto">
          <DialogHeader>
            <DialogTitle>Terms</DialogTitle>
            <DialogDescription>아래의 내용을 확인하세요.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 text-sm leading-6">
            {[...Array(20)].map((_, i) => (
              <p key={i}>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Dolores voluptas aperiam repellat ad quae, iste expedita, odit
                cumque quibusdam!
              </p>
            ))}
          </div>
          <DialogFooter>
            <DialogClose>Decline</DialogClose>
            <Button>Accept</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DemoFrame>
  ),
};
