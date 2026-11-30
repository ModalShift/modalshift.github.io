interface SignupEnvironment {
  PUBLIC_SIGNUP_ENDPOINT?: string;
  PUBLIC_SIGNUP_EMAIL_FIELD?: string;
  PUBLIC_SIGNUP_CONSENT_FIELD?: string;
  PUBLIC_SIGNUP_HIDDEN_FIELDS?: string;
}

export const infomaniakSignup = {
  endpoint: 'https://newsletter.infomaniak.com/v3/api/1/newsletters/webforms/27503/submit',
  emailField: 'inf[1]',
  // Public webform token supplied in Infomaniak's embeddable HTML, not an account API key.
  hiddenFields: {
    key: 'eyJpdiI6IjJmWkRwRzZ4WXlaXC9qQ2NpYU1lTk9tMU9xNTU0MGwzMk9DZnpleG1JQnRzPSIsIm1hYyI6ImM4NzM5NDM3M2MyNzUyNmMyMDJlYWE3MGJhYTA0MmUwNWEwNTEwOTBhYjdkODEyMDkzZjM5MWI5YWMxMTNkYWIiLCJ2YWx1ZSI6IkREZmhHXC9hOG9wbk1qSFRMZUZPc2lRZ3hXazhvaktBam5oaGM0MnZUVkVRPSJ9',
    webform_id: '27503',
  },
  challengeUrl: 'https://newsletter.infomaniak.com/v3/altcha-challenge',
  widgetScript: 'https://newsletter.infomaniak.com/v3/static/mcaptcha/altcha.min.js?v=1796043600',
} as const;

/** Configure the supplied Infomaniak form, preserving optional native-provider overrides. */
export function getSignupConfig(env: SignupEnvironment) {
  const endpoint = env.PUBLIC_SIGNUP_ENDPOINT?.trim() || infomaniakSignup.endpoint;
  if (new URL(endpoint).protocol !== 'https:') {
    throw new Error('PUBLIC_SIGNUP_ENDPOINT must be an HTTPS form action URL.');
  }
  const configuredHiddenFields = JSON.parse(env.PUBLIC_SIGNUP_HIDDEN_FIELDS || '{}');
  if (!configuredHiddenFields || Array.isArray(configuredHiddenFields) || typeof configuredHiddenFields !== 'object'
      || Object.values(configuredHiddenFields).some((value) => typeof value !== 'string')) {
    throw new Error('PUBLIC_SIGNUP_HIDDEN_FIELDS must be a JSON object with string values.');
  }
  const provider = endpoint === infomaniakSignup.endpoint ? 'infomaniak' : 'native';
  const hiddenFields: Record<string, string> = {
    ...(provider === 'infomaniak' ? infomaniakSignup.hiddenFields : {}),
    ...configuredHiddenFields,
  };
  const emailField = env.PUBLIC_SIGNUP_EMAIL_FIELD?.trim() || (provider === 'infomaniak' ? infomaniakSignup.emailField : 'email');
  const consentField = env.PUBLIC_SIGNUP_CONSENT_FIELD?.trim() || 'consent';
  if (emailField === consentField || emailField in hiddenFields || consentField in hiddenFields) {
    throw new Error('Sign-up email, consent and hidden field names must be distinct.');
  }
  return { endpoint, emailField, consentField, hiddenFields, provider };
}
