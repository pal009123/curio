import Link from 'next/link';
import { signupAction } from '@/app/auth/actions';
import { AuthForm } from '@/components/auth-form';

export default function SignupPage() {
  return (
    <section className="section section-compact auth-shell">
      <div className="auth-card">
        <p className="eyebrow">STUDENT REGISTRATION</p>
        <h1 className="page-title auth-title">Create your free account</h1>
        <p className="lead auth-lead">
          Unlock all classroom courses, save lesson progress across devices, and study at your own pace.
        </p>
        <AuthForm
          action={signupAction}
          submitLabel="Create account"
          fields={[
            { name: 'displayName', label: 'Full name', type: 'text', autoComplete: 'name', minLength: 2 },
            { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
            {
              name: 'password',
              label: 'Password (8+ characters)',
              type: 'password',
              autoComplete: 'new-password',
              minLength: 8,
            },
          ]}
        />
        <div className="auth-links">
          <Link className="text-link" href="/login">
            Already have an account? Sign in
          </Link>
        </div>
      </div>
    </section>
  );
}
