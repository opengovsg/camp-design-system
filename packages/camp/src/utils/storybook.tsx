import { PropsWithChildren, useMemo } from 'react'
import {
  Box,
  BoxProps,
  extendTheme,
  ThemeProvider,
  useTheme,
} from '@chakra-ui/react'
import { Args, Decorator } from '@storybook/react'
import { format } from 'date-fns'
import mockdate from 'mockdate'

import type { ComboboxItem } from '~/SingleSelect/types'
import { itemToLabelString } from '~/SingleSelect/utils/itemUtils'
import { breakpoints } from '~/theme/foundations/breakpoints'

/**
 * Helper function to convert theme breakpoint into viewport width in px for
 * Chromatic viewpoint snapshots.
 * @param breakpoint the theme breakpoint to convert
 * @returns the number pixel width of the given breakpoint.
 */
const breakpointToViewportWidth = (breakpoint: keyof typeof breakpoints) => {
  const rem = 16
  return parseInt(breakpoints[breakpoint].replace('em', '')) * rem
}

export const fixedHeightDecorator =
  (height: BoxProps['h']): Decorator =>
  (storyFn) => <Box h={height}>{storyFn()}</Box>

const WRAPPED_OPTION_LABEL = {
  '& p': { whiteSpace: 'normal', overflowX: 'visible', textOverflow: 'clip' },
}

const WrappedSelectLabels = ({ children }: PropsWithChildren) => {
  const theme = useTheme()
  const wrappedTheme = useMemo(
    () =>
      extendTheme(
        {
          components: {
            SingleSelect: { baseStyle: { item: WRAPPED_OPTION_LABEL } },
            MultiSelect: { baseStyle: { item: WRAPPED_OPTION_LABEL } },
          },
        },
        theme,
      ),
    [theme],
  )
  return <ThemeProvider theme={wrappedTheme}>{children}</ThemeProvider>
}

/**
 * Lets SingleSelect and MultiSelect option labels wrap instead of truncating,
 * the way consumers override it in their theme.
 */
export const wrappedSelectLabelsDecorator: Decorator = (storyFn) => (
  <WrappedSelectLabels>{storyFn()}</WrappedSelectLabels>
)

/** Option labels long enough to wrap onto several lines in a narrow select. */
export const WRAPPED_LABEL_SELECT_ITEMS = [
  'Khoo Teck Puat Hospital - Otorhinolaryngology Head and Neck Surgery (Ear, Nose & Throat or ENT)',
  'Tan Tock Seng Hospital - Otorhinolaryngology Head and Neck Surgery (Ear, Nose & Throat or ENT)',
  'Changi General Hospital - Otorhinolaryngology Head and Neck Surgery (Ear, Nose & Throat or ENT)',
  'Ng Teng Fong General Hospital - Otorhinolaryngology Head and Neck Surgery (Ear, Nose & Throat or ENT)',
  'Sengkang General Hospital - Otorhinolaryngology Head and Neck Surgery (Ear, Nose & Throat or ENT)',
  'Khoo Teck Puat Hospital - Cardiology',
  'Khoo Teck Puat Hospital - Dermatology',
  'Tan Tock Seng Hospital - Cardiology',
]

/** Queries into `WRAPPED_LABEL_SELECT_ITEMS` with their result counts. */
export const WRAPPED_LABEL_SELECT_QUERIES = [
  ['otorhinolaryngology', 5],
  ['general hospital', 3],
  ['khoo teck puat', 3],
  ['tan tock seng', 2],
  ['khoo teck puat hospital - oto', 1],
] as const

/** Case-insensitive substring filter, so story queries match exactly. */
export const substringSelectFilter = <Item extends ComboboxItem>(
  items: Item[],
  value: string,
) =>
  items.filter((item) =>
    itemToLabelString(item).toLowerCase().includes(value.toLowerCase()),
  )

/**
 * Throws unless the open SingleSelect or MultiSelect menu lists `count` rows
 * and either shows each of them whole without scrolling, or is exactly
 * `maxHeight` tall and scrolls.
 */
export const assertSelectMenuFitsRows = (
  document: Document,
  count: number,
  maxHeight: number,
) => {
  const scroller = document.querySelector('[role="listbox"]')?.firstElementChild
  if (!scroller) throw new Error('The menu must be open with options')
  const rows = scroller.querySelectorAll('[role="option"]')
  if (rows.length !== count)
    throw new Error(`Expected ${count} options, found ${rows.length}`)
  const { clientHeight, scrollHeight } = scroller
  if (scrollHeight > maxHeight) {
    if (clientHeight !== maxHeight)
      throw new Error(
        `Expected the menu at its ${maxHeight}px cap, got ${clientHeight}px`,
      )
    return
  }
  if (scrollHeight > clientHeight)
    throw new Error(
      `The menu clips its rows: ${clientHeight}px tall, ${scrollHeight}px of rows`,
    )
  const bounds = scroller.getBoundingClientRect()
  rows.forEach((row) => {
    const rect = row.getBoundingClientRect()
    if (rect.top < bounds.top - 1 || rect.bottom > bounds.bottom + 1)
      throw new Error(`Option "${row.textContent}" is cut off`)
  })
}

/**
 * Viewports mapping viewport key to their width in (pixel) number.
 * Used for Chromatic viewpoint snapshots which requires the numbers in pixels.
 */
export const viewports = {
  sm: breakpointToViewportWidth('sm'),
  md: breakpointToViewportWidth('md'),
  lg: breakpointToViewportWidth('lg'),
  xl: breakpointToViewportWidth('xl'),
}

export const getMobileViewParameters = () => {
  return {
    viewport: {
      defaultViewport: 'mobile1',
    },
    chromatic: { viewports: [viewports.sm] },
  }
}

export const getTabletViewParameters = () => {
  return {
    viewport: {
      defaultViewport: 'tablet',
    },
    chromatic: { viewports: [viewports.md] },
  }
}

export const mockDateDecorator: Decorator<Args> = (storyFn, { parameters }) => {
  mockdate.reset()

  if (!parameters.mockdate) {
    return storyFn()
  }

  mockdate.set(parameters.mockdate)

  const mockedDate = format(parameters.mockdate, 'dd-mm-yyyy HH:mma')

  return (
    <Box>
      <Box
        pos="fixed"
        top={0}
        right={0}
        bg="white"
        p="0.25rem"
        fontSize="0.75rem"
        lineHeight={1}
        zIndex="docked"
      >
        Mocking date: {mockedDate}
      </Box>
      {storyFn()}
    </Box>
  )
}
