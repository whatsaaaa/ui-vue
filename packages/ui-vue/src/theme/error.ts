/*
 * An error page: its status code, what went wrong and a way back. Its buttons are the package's,
 * so it only sets its own words and its spaces. The code is a label in mono in the secondary
 * text, what went wrong the page title's style, compact below 64rem, and the sentence under it the
 * lead. Its icon is the system's larger icon size, in the secondary text too.
 */
export default {
  slots: {
    leading: 'mb-(--ws-space-16)',
    leadingIcon: 'size-icon-lg text-text-secondary',
    statusCode: 'font-mono text-label font-semibold text-text-secondary',
    statusMessage:
      'mt-(--ws-space-8) font-mono text-h1-compact sm:text-h1-compact lg:text-h1 font-(--ws-text-h1-font-weight) text-text',
    message: 'mt-(--ws-space-16) font-sans text-lead text-text-secondary',
    links: 'mt-(--ws-space-32) gap-(--ws-space-12)',
  },
}
