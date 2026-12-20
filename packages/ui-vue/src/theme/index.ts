import accordion from './accordion.ts'
import alert from './alert.ts'
import authForm from './auth-form.ts'
import avatarGroup from './avatar-group.ts'
import avatar from './avatar.ts'
import badge from './badge.ts'
import banner from './banner.ts'
import blogPost from './blog-post.ts'
import breadcrumb from './breadcrumb.ts'
import button from './button.ts'
import calendar from './calendar.ts'
import card from './card.ts'
import changelogVersion from './changelog-version.ts'
import checkboxGroup from './checkbox-group.ts'
import checkbox from './checkbox.ts'
import chip from './chip.ts'
import commandPalette from './command-palette.ts'
import container from './container.ts'
import contextMenu from './context-menu.ts'
import drawer from './drawer.ts'
import dropdownMenu from './dropdown-menu.ts'
import empty from './empty.ts'
import error from './error.ts'
import fieldGroup from './field-group.ts'
import fileUpload from './file-upload.ts'
import formField from './form-field.ts'
import header from './header.ts'
import inputDate from './input-date.ts'
import inputMenu from './input-menu.ts'
import inputNumber from './input-number.ts'
import inputTags from './input-tags.ts'
import inputTime from './input-time.ts'
import input from './input.ts'
import kbd from './kbd.ts'
import link from './link.ts'
import listbox from './listbox.ts'
import modal from './modal.ts'
import navigationMenu from './navigation-menu.ts'
import pageAnchors from './page-anchors.ts'
import pageCard from './page-card.ts'
import pageCTA from './page-cta.ts'
import pageFeature from './page-feature.ts'
import pageHeader from './page-header.ts'
import pageHero from './page-hero.ts'
import pageLinks from './page-links.ts'
import pageSection from './page-section.ts'
import pagination from './pagination.ts'
import pinInput from './pin-input.ts'
import popover from './popover.ts'
import pricingPlan from './pricing-plan.ts'
import pricingTable from './pricing-table.ts'
import progress from './progress.ts'
import radioGroup from './radio-group.ts'
import selectMenu from './select-menu.ts'
import select from './select.ts'
import separator from './separator.ts'
import { colors } from './shared.ts'
import skeleton from './skeleton.ts'
import slideover from './slideover.ts'
import slider from './slider.ts'
import stepper from './stepper.ts'
import switchTheme from './switch.ts'
import table from './table.ts'
import tabs from './tabs.ts'
import textarea from './textarea.ts'
import toast from './toast.ts'
import toggle from './toggle.ts'
import toggleGroup from './toggle-group.ts'
import timeline from './timeline.ts'
import tooltip from './tooltip.ts'
import tree from './tree.ts'
import user from './user.ts'

/*
 * The names the design system's Tailwind entry adds to Tailwind's. tailwind-merge, which Nuxt UI
 * resolves conflicting classes with, has to know each in its utility. Otherwise it keeps both of
 * h-control and h-12, or of ease-standard and ease-out, so that Tailwind's order of the two
 * decides and not which comes last; and it takes text-label or border-thick for a color, one
 * that drops text-text or border-border, or is dropped by them.
 */

/** The text styles, as font sizes. */
const textStyles = [
  'display',
  'display-compact',
  'h1',
  'h1-compact',
  'h2',
  'h2-compact',
  'h3',
  'h4',
  'lead',
  'tagline',
  'tagline-compact',
  'body',
  'body-sm',
  'label',
  'label-sm',
  'caption',
  'overline',
  'code',
]

/** The sizes, as spacing: h-control, size-check, max-w-content. */
const sizes = [
  'check',
  'check-xs',
  'check-sm',
  'check-lg',
  'check-xl',
  'content',
  'control',
  'control-xs',
  'control-sm',
  'control-lg',
  'control-xl',
  'frame',
  'icon',
  'icon-lg',
  'outline',
  'sidebar',
  'status-line',
  'step',
  'tab-bar',
  'tick-sm',
  'tick-lg',
]

/**
 * The border widths, which Tailwind takes on every side of a border and on the dividers:
 * tailwind-merge has no theme key for them, but a class group for each.
 */
const borderWidths = ['thin', 'medium', 'thick']
const borderWidthGroups = {
  ...Object.fromEntries(
    ['', '-x', '-y', '-s', '-e', '-bs', '-be', '-t', '-r', '-b', '-l'].map((side) => [
      `border-w${side}`,
      [{ [`border${side}`]: borderWidths }],
    ]),
  ),
  'divide-x': [{ 'divide-x': borderWidths }],
  'divide-y': [{ 'divide-y': borderWidths }],
}

/**
 * What a fill says of its color, for the edge of the parts on it: raised-fill, other-fill and
 * no-fill set the same property, so the last of them is the one, as with a color. See shared.ts.
 */
const fillGroups = { 'raised-edge': ['raised-fill', 'other-fill', 'no-fill'] }

/**
 * The module options: the theme's colors, without secondary. Nuxt UI's transitions stay on:
 * the component themes take them off for a reader who asks for less motion. Turned off here,
 * Nuxt UI's generated theme types would no longer take a variant's classes slot by slot.
 */
export const theme = {
  colors: [...colors],
}

/**
 * The app config: what app.config.ts gives defineAppConfig as ui on Nuxt, and the Vite plugin
 * takes as ui on Vue.
 */
export const ui = {
  tv: {
    twMergeConfig: {
      extend: {
        theme: { text: textStyles, spacing: sizes, ease: ['standard'] },
        classGroups: { ...borderWidthGroups, ...fillGroups },
      },
    },
  },
  accordion,
  alert,
  authForm,
  avatar,
  avatarGroup,
  badge,
  banner,
  blogPost,
  breadcrumb,
  button,
  calendar,
  card,
  changelogVersion,
  checkbox,
  checkboxGroup,
  chip,
  commandPalette,
  container,
  contextMenu,
  drawer,
  dropdownMenu,
  empty,
  error,
  fieldGroup,
  fileUpload,
  formField,
  header,
  input,
  inputDate,
  inputMenu,
  inputNumber,
  inputTags,
  inputTime,
  kbd,
  link,
  listbox,
  modal,
  navigationMenu,
  pageAnchors,
  pageCard,
  pageCTA,
  pageFeature,
  pageHeader,
  pageHero,
  pageLinks,
  pageSection,
  pagination,
  pinInput,
  popover,
  pricingPlan,
  pricingTable,
  progress,
  radioGroup,
  select,
  selectMenu,
  separator,
  skeleton,
  slideover,
  slider,
  stepper,
  switch: switchTheme,
  table,
  tabs,
  textarea,
  timeline,
  toast,
  toggle,
  toggleGroup,
  tooltip,
  tree,
  user,
}
