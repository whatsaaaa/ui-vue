import { cardDescription, cardTitle } from './card.ts'
import { markIcon, transition } from './shared.ts'

/*
 * A feature of a landing page: an icon, a title and a sentence, as a card's are, without the
 * panel. The title is a minor heading in mono and the sentence the body's small text in the
 * secondary color; the icon is a graphic in brand at the system's large icon size.
 *
 * A feature that is a link underlines its title under the pointer, as a link's words are, and
 * shows the system's focus ring around it while its link has the focus.
 */
export default {
  slots: {
    leadingIcon: markIcon,
    title: cardTitle,
    description: cardDescription,
  },
  variants: {
    to: {
      true: {
        root: `group/page-feature outline-interactive has-focus-visible:outline-2 has-focus-visible:outline-solid has-focus-visible:outline-offset-3 ${transition}`,
        title: 'group-hover/page-feature:underline',
      },
    },
  },
}
