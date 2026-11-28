'use server';

import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { getSupabaseConfig } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/server';
import { deleteAccountSchema, profileSchema } from '@/lib/validation';

export type ProfileFormState = {
  error?: string;
  message?: string;
};

export async function updateProfileAction(
  _prev: ProfileFormState,
  formData: FormData,
): Promise<ProfileFormState> {
  const session = await requireUser('/profile');
  const parsed = profileSchema.safeParse({
    displayName: formData.get('displayName'),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid display name.' };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from('profiles')
    .update({
      display_name: parsed.data.displayName,
      updated_at: new Date().toISOString(),
    })
    .eq('id', session.user.id);

  if (error) {
    return { error: 'Could not update your profile right now. Please try again.' };
  }

  revalidatePath('/profile');
  revalidatePath('/classroom');
  revalidatePath('/', 'layout');

  return { message: 'Profile updated.' };
}

export async function deleteAccountAction(
  _prev: ProfileFormState,
  formData: FormData,
): Promise<ProfileFormState> {
  const session = await requireUser('/profile');
  const parsed = deleteAccountSchema.safeParse({
    confirmation: formData.get('confirmation'),
    password: formData.get('password'),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid confirmation details.' };
  }

  const supabase = await createClient();
  if (!session.user.email) {
    return { error: 'Cannot verify account password without an email address.' };
  }

  const { error: verifyError } = await supabase.auth.signInWithPassword({
    email: session.user.email,
    password: parsed.data.password,
  });
  if (verifyError) {
    return { error: 'Current password is incorrect.' };
  }

  const secretKey = (
    process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY
  )?.trim();

  if (secretKey) {
    const { url } = getSupabaseConfig();
    const adminClient = createSupabaseAdmin(url, secretKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { error: deleteError } = await adminClient.auth.admin.deleteUser(
      session.user.id,
    );
    if (deleteError) {
      if (deleteError.message?.toLowerCase().includes('last active administrator')) {
        return {
          error:
            'You cannot delete the last active administrator account. Assign another administrator first.',
        };
      }
      return { error: 'Could not delete your account right now. Please try again.' };
    }
  } else {
    const { error: rpcError } = await supabase.rpc('delete_own_account');
    if (rpcError) {
      if (rpcError.message?.toLowerCase().includes('last active administrator')) {
        return {
          error:
            'You cannot delete the last active administrator account. Assign another administrator first.',
        };
      }
      return {
        error:
          'Account deletion is not enabled in the database yet. Run migration 0003 in Supabase SQL Editor.',
      };
    }
  }

  await supabase.auth.signOut();
  revalidatePath('/', 'layout');
  redirect('/');
}
