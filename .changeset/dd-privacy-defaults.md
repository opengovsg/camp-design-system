---
"@opengovsg/design-system-react": minor
---

Add Datadog RUM privacy defaults. Form controls (`Input`, `Textarea`, `NumberInput`, selects, date pickers, `Calendar`, `TagInput`, `PhoneNumberInput`, attachment file rows) are now masked in session replay and name click actions after their `name` prop. `Checkbox`, `Radio` and `Switch` mask the control but keep the option label readable. `FormLabel`, `FormHelperText`, `FormErrorMessage`, `RestrictedGovtMasthead`, `RestrictedFooter` and `Pagination` are allowed, so they stay readable in apps whose replay default is `mask`; pass `data-dd-privacy="mask"` if a label is built from user data. See "Datadog RUM privacy defaults" in the README.
