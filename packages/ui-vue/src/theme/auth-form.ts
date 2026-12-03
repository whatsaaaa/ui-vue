/*
 * A form to sign in or to sign up: its fields, its buttons and its separator are the package's,
 * so the form only sets its own words and its spaces. Its title is a subsection heading in mono,
 * the sentence under it and the line under the form the body's small text in the secondary
 * color. Its icon is the system's larger icon size.
 */
export default {
  slots: {
    root: 'space-y-(--ws-space-24)',
    leading: 'mb-(--ws-space-8)',
    leadingIcon: 'size-icon-lg',
    title: 'font-mono text-h3 font-(--ws-text-h3-font-weight) text-text',
    description: 'mt-(--ws-space-4) font-sans text-body-sm text-text-secondary',
    body: 'gap-y-(--ws-space-24)',
    providers: 'space-y-(--ws-space-12)',
    form: 'space-y-(--ws-space-20)',
    footer: 'mt-(--ws-space-8) font-sans text-body-sm text-text-secondary',
  },
}
