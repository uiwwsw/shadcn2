"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { Slot } from "@radix-ui/react-slot";
import {
  Controller,
  FormProvider,
  useFormContext,
  useFormState,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import { cn } from "@/lib";
import { Label } from "@/components/ui/label";

const Form = FormProvider;

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
  name: TName;
};

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue
);

/**
 * @description
 * `FormField` 컴포넌트는 `react-hook-form`의 `Controller`를 감싸 이름 정보를 하위 컨텍스트에 전달합니다.
 *
 * @template TFieldValues, TName
 * @param {ControllerProps<TFieldValues, TName>} props - 연결할 필드 이름과 렌더링 함수를 포함한 컨트롤러 속성입니다.
 * @returns {JSX.Element} 컨트롤러와 필드 컨텍스트를 제공하는 래퍼를 반환합니다.
 *
 * @example
 * <FormField name="email" render={({ field }) => <Input {...field} />} />
 */
const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
};

/**
 * @description
 * `useFormField` 훅은 가장 가까운 `FormField`와 `FormItem` 컨텍스트에서 필드 ID와 오류 상태를 추출합니다.
 *
 * @returns {{
 *   id: string;
 *   name: FieldPath<FieldValues>;
 *   formItemId: string;
 *   formDescriptionId: string;
 *   formMessageId: string;
 *   invalid: boolean;
 *   isTouched: boolean;
 *   isDirty: boolean;
 *   error?: unknown;
 * }} 필드 렌더링에 필요한 식별자와 상태 정보를 반환합니다.
 *
 * @example
 * const { formMessageId, error } = useFormField();
 */
const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState } = useFormContext();
  const formState = useFormState({ name: fieldContext.name });
  const fieldState = getFieldState(fieldContext.name, formState);

  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>");
  }

  const { id } = itemContext;

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  };
};

type FormItemContextValue = {
  id: string;
};

const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue
);

/**
 * @description
 * `FormItem` 컴포넌트는 폼 필드를 감싸며 내부 요소에 공유할 고유 ID를 제공합니다.
 *
 * @param {React.ComponentProps<"div">} props - 래퍼 요소의 속성을 정의하는 div props입니다.
 * @returns {JSX.Element} 폼 필드를 위한 래퍼 div를 반환합니다.
 *
 * @example
 * <FormItem>
 *   <FormLabel>이메일</FormLabel>
 *   <FormControl>
 *     <Input />
 *   </FormControl>
 * </FormItem>
 */
function FormItem({ className, ...props }: React.ComponentProps<"div">) {
  const id = React.useId();

  return (
    <FormItemContext.Provider value={{ id }}>
      <div
        data-slot="form-item"
        className={cn("grid gap-2", className)}
        {...props}
      />
    </FormItemContext.Provider>
  );
}

/**
 * @description
 * `FormLabel` 컴포넌트는 `useFormField` 컨텍스트에서 가져온 상태에 따라 라벨과 오류 스타일을 적용합니다.
 *
 * @param {React.ComponentProps<typeof LabelPrimitive.Root>} props - 라벨 콘텐츠와 속성을 정의하는 props입니다.
 * @returns {JSX.Element} 폼 필드에 연결된 라벨 요소를 반환합니다.
 *
 * @example
 * <FormLabel>비밀번호</FormLabel>
 */
function FormLabel({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  const { error, formItemId } = useFormField();

  return (
    <Label
      data-slot="form-label"
      data-error={!!error}
      className={cn("data-[error=true]:text-destructive", className)}
      htmlFor={formItemId}
      {...props}
    />
  );
}

/**
 * @description
 * `FormControl` 컴포넌트는 실제 입력 요소에 필요한 ARIA 속성과 ID를 자동으로 부여합니다.
 *
 * @param {React.ComponentProps<typeof Slot>} props - 제어할 입력을 렌더링하는 슬롯 props입니다.
 * @returns {JSX.Element} 폼 컨트롤 요소를 감싸는 슬롯을 반환합니다.
 *
 * @example
 * <FormControl>
 *   <Input />
 * </FormControl>
 */
function FormControl({ ...props }: React.ComponentProps<typeof Slot>) {
  const { error, formItemId, formDescriptionId, formMessageId } =
    useFormField();

  return (
    <Slot
      data-slot="form-control"
      id={formItemId}
      aria-describedby={
        !error
          ? `${formDescriptionId}`
          : `${formDescriptionId} ${formMessageId}`
      }
      aria-invalid={!!error}
      {...props}
    />
  );
}

/**
 * @description
 * `FormDescription` 컴포넌트는 필드에 대한 추가 설명을 렌더링하며 ARIA 연결을 자동으로 처리합니다.
 *
 * @param {React.ComponentProps<"p">} props - 설명 텍스트와 스타일을 정의하는 문단 props입니다.
 * @returns {JSX.Element} 폼 필드 설명 단락을 반환합니다.
 */
function FormDescription({ className, ...props }: React.ComponentProps<"p">) {
  const { formDescriptionId } = useFormField();

  return (
    <p
      data-slot="form-description"
      id={formDescriptionId}
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

/**
 * @description
 * `FormMessage` 컴포넌트는 검증 오류가 있을 때 메시지를 표시하며, 없을 경우에는 `null`을 반환합니다.
 *
 * @param {React.ComponentProps<"p">} props - 오류 메시지를 커스터마이징할 수 있는 문단 props입니다.
 * @returns {JSX.Element | null} 오류 메시지를 담은 단락 혹은 `null`을 반환합니다.
 */
function FormMessage({ className, ...props }: React.ComponentProps<"p">) {
  const { error, formMessageId } = useFormField();
  const body = error ? String(error?.message ?? "") : props.children;

  if (!body) {
    return null;
  }

  return (
    <p
      data-slot="form-message"
      id={formMessageId}
      className={cn("text-destructive text-sm", className)}
      {...props}
    >
      {body}
    </p>
  );
}

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
};
