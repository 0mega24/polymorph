import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  fieldProps,
  Input,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactElement } from "react";

type FormText = { email: string; name: string; nameDescription: string; code: string; codeError: string; send: string };

const english: FormText = {
  email: "Email",
  name: "Display name",
  nameDescription: "Shown on your profile.",
  code: "Invite code",
  codeError: "This invite code was already used.",
  send: "Send",
};

/** The browser blocks submit on `required` and `type="email"`; the invite code error is a server answer. */
function SignupForm({ text = english }: { text?: FormText }): ReactElement {
  const email = fieldProps("form-email");
  const name = fieldProps("form-name", { description: true });
  const code = fieldProps("form-code", { error: true });
  return (
    <form
      className="max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <FieldGroup>
        <Field>
          <FieldLabel {...email.label}>{text.email}</FieldLabel>
          <Input {...email.control} type="email" required autoComplete="email" />
        </Field>
        <Field>
          <FieldLabel {...name.label}>{text.name}</FieldLabel>
          <Input {...name.control} />
          <FieldDescription {...name.description}>{text.nameDescription}</FieldDescription>
        </Field>
        <Field>
          <FieldLabel {...code.label}>{text.code}</FieldLabel>
          <Input {...code.control} defaultValue="AB-1234" />
          <FieldError {...code.error}>{text.codeError}</FieldError>
        </Field>
        <Button type="submit">{text.send}</Button>
      </FieldGroup>
    </form>
  );
}

const meta = {
  title: "Forms/Field form",
  component: SignupForm,
} satisfies Meta<typeof SignupForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongContent: Story = {
  args: {
    text: {
      ...english,
      email: "Work email address that we use for invoices and security notices",
      codeError:
        "This invite code was already used by another account. Ask the person who invited you for a new one, or contact support with the code and the date.",
    },
  },
};

export const RTL: Story = {
  render: () => (
    <div dir="rtl">
      <SignupForm
        text={{
          email: "البريد الإلكتروني",
          name: "الاسم المعروض",
          nameDescription: "يظهر في ملفك الشخصي.",
          code: "رمز الدعوة",
          codeError: "تم استخدام رمز الدعوة هذا من قبل.",
          send: "إرسال",
        }}
      />
    </div>
  ),
};
