import { forcedEdge } from './shared.ts'

/*
 * A skeleton: the place of what is loading, in the raised color, with the medium radius. It
 * pulses while it waits, only for a reader who has not asked for less motion: asked for less, it
 * rests, still in the raised color.
 *
 * Forced colors paint every background in the page color, so the place would be gone: there it
 * has an edge in the text color, CanvasText, as a panel does.
 */
export default {
  base: `bg-raised rounded-md motion-reduce:animate-none ${forcedEdge}`,
}
