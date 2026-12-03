<script setup lang="ts">
const fields = [
  { name: 'email', type: 'email' as const, label: 'Email address', required: true },
  { name: 'password', type: 'password' as const, label: 'Password', required: true },
  { name: 'remember', type: 'checkbox' as const, label: 'Remember me' },
]

const providers = [{ label: 'Continue with a passkey', icon: 'i-lucide-key-round' }]

/** Who signed in, once the first form is sent: the form says so under it. */
const signedIn = ref('')

function signIn(event: { data: { email?: string } }) {
  signedIn.value = event.data.email ?? ''
}
</script>

<template>
  <GallerySection
    id="auth-form"
    title="UAuthForm"
    lead="A form to sign in or to sign up, made of the package's fields, buttons and separator. Its title is a subsection heading in mono, the sentence under it the body's small text in the secondary color, and its icon the system's larger icon size."
  >
    <GalleryRow label="states" align="start">
      <GalleryItem caption="rest">
        <div class="flex w-80 max-w-full flex-col gap-4">
          <UAuthForm
            title="Sign in"
            description="Use the email you registered with."
            icon="i-lucide-lock"
            :fields="fields"
            :providers="providers"
            :submit="{ label: 'Sign in' }"
            data-testid="auth-form"
            @submit="signIn"
          />
          <p v-if="signedIn" class="text-body-sm text-text-secondary" role="status">
            Signed in as {{ signedIn }}.
          </p>
        </div>
      </GalleryItem>
      <GalleryItem caption="loading">
        <UAuthForm
          class="w-80 max-w-full"
          title="Sign in"
          description="Use the email you registered with."
          icon="i-lucide-lock"
          :fields="fields.slice(0, 2)"
          :submit="{ label: 'Sign in' }"
          loading
        />
      </GalleryItem>
    </GalleryRow>
  </GallerySection>
</template>
