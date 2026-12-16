import {
  FormErrorIcon,
  FormErrorMessage as ChakraFormErrorMessage,
  FormErrorMessageProps as ChakraFormErrorMessageProps,
} from '@chakra-ui/react'

import { BxsErrorCircle } from '~/icons'

export type FormErrorMessageProps = ChakraFormErrorMessageProps

/**
 * @precondition This element should be instantiated as a child of ChakraUI's
 * `FormControl` element, and `FormControl` must have an `isInvalid = true` prop
 * before this element will be displayed.
 *
 * Used to provide feedback about an invalid input, and suggest clear instructions on how to fix it.
 */
export const FormErrorMessage = ({
  children,
  ...props
}: FormErrorMessageProps): JSX.Element => {
  return (
    <ChakraFormErrorMessage alignItems="top" data-dd-privacy="allow" {...props}>
      <FormErrorIcon as={BxsErrorCircle} />
      {children}
    </ChakraFormErrorMessage>
  )
}
