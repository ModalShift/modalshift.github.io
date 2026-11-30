import assert from 'node:assert/strict';
import test from 'node:test';
import { getSignupConfig, infomaniakSignup } from '../src/lib/signup.ts';

test('the supplied Infomaniak form works without deployment environment variables', () => {
  const config = getSignupConfig({});
  assert.equal(config.endpoint, infomaniakSignup.endpoint);
  assert.equal(config.provider, 'infomaniak');
  assert.equal(config.emailField, 'inf[1]');
  assert.equal(config.consentField, 'consent');
  assert.deepEqual(config.hiddenFields, infomaniakSignup.hiddenFields);
  assert.equal(config.hiddenFields.webform_id, '27503');
});

test('blank values from .env.example retain the working Infomaniak defaults', () => {
  const config = getSignupConfig({ PUBLIC_SIGNUP_ENDPOINT: '', PUBLIC_SIGNUP_EMAIL_FIELD: '', PUBLIC_SIGNUP_CONSENT_FIELD: '', PUBLIC_SIGNUP_HIDDEN_FIELDS: '{}' });
  assert.equal(config.emailField, 'inf[1]');
  assert.deepEqual(config.hiddenFields, infomaniakSignup.hiddenFields);
});

test('native provider overrides do not inherit Infomaniak fields or scripts', () => {
  const config = getSignupConfig({
    PUBLIC_SIGNUP_ENDPOINT: 'https://example.org/subscribe',
    PUBLIC_SIGNUP_EMAIL_FIELD: 'contact[email]',
    PUBLIC_SIGNUP_CONSENT_FIELD: 'contact[consent]',
    PUBLIC_SIGNUP_HIDDEN_FIELDS: '{"form_id":"review"}',
  });
  assert.equal(config.provider, 'native');
  assert.equal(config.emailField, 'contact[email]');
  assert.equal(config.consentField, 'contact[consent]');
  assert.deepEqual(config.hiddenFields, { form_id: 'review' });
});

test('additional hidden values preserve the Infomaniak public form token', () => {
  const config = getSignupConfig({ PUBLIC_SIGNUP_HIDDEN_FIELDS: '{"source":"website"}' });
  assert.equal(config.hiddenFields.key, infomaniakSignup.hiddenFields.key);
  assert.equal(config.hiddenFields.webform_id, '27503');
  assert.equal(config.hiddenFields.source, 'website');
});

test('invalid action URLs, hidden fields and field collisions fail at build time', () => {
  for (const endpoint of ['http://example.org/signup', 'javascript:alert(1)', 'not a URL']) {
    assert.throws(() => getSignupConfig({ PUBLIC_SIGNUP_ENDPOINT: endpoint }));
  }
  for (const hidden of ['null', '[]', '{"form_id":123}', 'invalid JSON']) {
    assert.throws(() => getSignupConfig({ PUBLIC_SIGNUP_HIDDEN_FIELDS: hidden }));
  }
  assert.throws(() => getSignupConfig({ PUBLIC_SIGNUP_EMAIL_FIELD: 'consent' }));
  assert.throws(() => getSignupConfig({ PUBLIC_SIGNUP_CONSENT_FIELD: 'webform_id' }));
  assert.throws(() => getSignupConfig({ PUBLIC_SIGNUP_HIDDEN_FIELDS: '{"inf[1]":"collision"}' }));
});
