import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { LoginFormValues } from '@/features/auth/model/auth-form.schema';
import { Button } from '@/components/ui/atoms/Button';
import { Input } from '@/components/ui/atoms/Input';
import { FormField } from '@/components/ui/molecules/FormField';

export type AuthFormValues = LoginFormValues;

type Props = {
  schema: z.ZodSchema<AuthFormValues>;
  submitLabel: string;
  pendingLabel: string;
  submitError: string | null;
  onSubmit: (values: AuthFormValues) => Promise<void>;
};

export function AuthForm({
  schema,
  submitLabel,
  pendingLabel,
  submitError,
  onSubmit,
}: Props) {
  const defaultEmail =
    import.meta.env.VITE_DEFAULT_LOGIN_EMAIL ?? 'hr.admin@company.local';
  const defaultPassword =
    import.meta.env.VITE_DEFAULT_LOGIN_PASSWORD ?? 'ChangeMe123!';

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormValues>({
    defaultValues: { email: defaultEmail, password: defaultPassword },
  });

  const submit = async (values: AuthFormValues) => {
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      if (fieldErrors.email?.[0]) {
        setError('email', { message: fieldErrors.email[0] });
      }
      if (fieldErrors.password?.[0]) {
        setError('password', { message: fieldErrors.password[0] });
      }
      return;
    }

    await onSubmit(parsed.data);
  };

  return (
    <form onSubmit={handleSubmit(submit)} className='mt-6 flex flex-col gap-4'>
      <FormField
        label='Email'
        error={errors.email?.message ? String(errors.email.message) : undefined}
      >
        <Input
          type='email'
          placeholder='nama@contoh.com'
          {...register('email')}
        />
      </FormField>

      <FormField
        label='Kata Sandi'
        error={
          errors.password?.message ? String(errors.password.message) : undefined
        }
      >
        <Input
          type='text'
          placeholder='Minimal 8 karakter'
          {...register('password')}
        />
      </FormField>

      {submitError ? (
        <p className='text-sm font-semibold text-rose-400'>{submitError}</p>
      ) : null}

      <Button type='submit' disabled={isSubmitting}>
        {isSubmitting ? pendingLabel : submitLabel}
      </Button>
    </form>
  );
}
