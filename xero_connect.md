# Xero OAuth Connect Guide

This file explains how to use the following Xero authorization URL to get:

- authorization `code`
- `access_token`
- `refresh_token`
- `tenantId`

Authorization URL provided:

```text
https://login.xero.com/identity/connect/authorize?response_type=code&client_id=463A7AE9C66A40D98D5D049A6EE0BFD9&redirect_uri=https://demo.techsimba.in/JH-group-2/public/callback&scope=openid%20profile%20email%20offline_access%20accounting.invoices%20accounting.contacts%20accounting.settings%20accounting.attachments&state=123
```

## 1. What this URL does

When this URL is opened in a browser:

1. The user signs in to Xero
2. The user grants consent to the requested scopes
3. Xero redirects back to:

```text
https://demo.techsimba.in/JH-group-2/public/callback


The callback will receive query params similar to:

```text
https://demo.techsimba.in/JH-group-2/public/callback?code=YOUR_AUTH_CODE&scope=...&state=123&session_state=...
```

The important value is `code`.

## 2. Capture the authorization code

Your backend callback handler should read:

- `code`
- `state`

Validate that `state` matches what you sent. In your URL the current state is `123`, but in production this should be a unique random value per request.

Example callback logic:

```js
const code = req.query.code;
const state = req.query.state;
```

## 3. Exchange the code for access token and refresh token

After you receive the `code`, call Xero's token endpoint:

```text
POST https://identity.xero.com/connect/token
```

### Required headers

```text
Content-Type: application/x-www-form-urlencoded
Authorization: Basic base64(CLIENT_ID:CLIENT_SECRET)
```

### Required body

```text
grant_type=authorization_code
code=YOUR_AUTH_CODE
redirect_uri=https://demo.techsimba.in/JH-group-2/public/callback
```

### cURL example

```bash
curl --request POST \
  --url https://identity.xero.com/connect/token \
  --header "Content-Type: application/x-www-form-urlencoded" \
  --header "Authorization: Basic BASE64_CLIENT_ID_AND_SECRET" \
  --data "grant_type=authorization_code" \
  --data "code=YOUR_AUTH_CODE" \
  --data "redirect_uri=https://demo.techsimba.in/JH-group-2/public/callback"
```

### Node.js example

```js
const axios = require('axios');

async function getXeroTokens(code) {
  const clientId = process.env.XERO_CLIENT_ID;
  const clientSecret = process.env.XERO_CLIENT_SECRET;
  const redirectUri = 'https://demo.techsimba.in/JH-group-2/public/callback';

  const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString(
    'base64',
  );

  const body = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    redirect_uri: redirectUri,
  });

  const response = await axios.post(
    'https://identity.xero.com/connect/token',
    body.toString(),
    {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${basicAuth}`,
      },
    },
  );

  return response.data;
}
```

### Expected response

The response will include values similar to:

```json
{
  "id_token": "...",
  "access_token": "...",
  "expires_in": 1800,
  "token_type": "Bearer",
  "refresh_token": "...",
  "scope": "openid profile email offline_access accounting.invoices accounting.contacts accounting.settings accounting.attachments"
}
```

Store at least:

- `access_token`
- `refresh_token`
- `expires_in`
- token created time

## 4. Get the tenant id

After getting the `access_token`, call:

```text
GET https://api.xero.com/connections
```

### Header

```text
Authorization: Bearer ACCESS_TOKEN
```

### cURL example

```bash
curl --request GET \
  --url https://api.xero.com/connections \
  --header "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Example response

```json
[
  {
    "id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    "tenantId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    "tenantType": "ORGANISATION",
    "tenantName": "Your Xero Organisation"
  }
]
```

Use:

- `tenantId` as the Xero tenant id

For most Accounting API calls, send:

```text
Authorization: Bearer ACCESS_TOKEN
xero-tenant-id: TENANT_ID
Accept: application/json
```

## 5. Refresh the access token

Xero access tokens are short-lived, so use the refresh token before or after expiry.

Refresh endpoint:

```text
POST https://identity.xero.com/connect/token
```

### Required headers

```text
Content-Type: application/x-www-form-urlencoded
Authorization: Basic base64(CLIENT_ID:CLIENT_SECRET)
```

### Required body

```text
grant_type=refresh_token
refresh_token=YOUR_REFRESH_TOKEN
```

### cURL example

```bash
curl --request POST \
  --url https://identity.xero.com/connect/token \
  --header "Content-Type: application/x-www-form-urlencoded" \
  --header "Authorization: Basic BASE64_CLIENT_ID_AND_SECRET" \
  --data "grant_type=refresh_token" \
  --data "refresh_token=YOUR_REFRESH_TOKEN"
```

### Node.js example

```js
const axios = require('axios');

async function refreshXeroToken(refreshToken) {
  const clientId = process.env.XERO_CLIENT_ID;
  const clientSecret = process.env.XERO_CLIENT_SECRET;

  const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString(
    'base64',
  );

  const body = new URLSearchParams({
    grant_type: 'refresh_token',
    refresh_token: refreshToken,
  });

  const response = await axios.post(
    'https://identity.xero.com/connect/token',
    body.toString(),
    {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${basicAuth}`,
      },
    },
  );

  return response.data;
}
```

### Important refresh-token rule

Whenever Xero returns a new `refresh_token`, replace the old one in storage with the new one.

## 6. Full end-to-end flow

1. Open the Xero authorize URL
2. User logs in and approves access
3. Xero redirects to your callback URL with `code`
4. Exchange `code` at `https://identity.xero.com/connect/token`
5. Save `access_token` and `refresh_token`
6. Call `https://api.xero.com/connections`
7. Save `tenantId`
8. Use `access_token` + `tenantId` for Xero API requests
9. Refresh tokens using `refresh_token` whenever needed

## 7. Example backend callback implementation

```js
const axios = require('axios');

async function xeroCallbackHandler(req, res) {
  try {
    const code = req.query.code;
    const state = req.query.state;

    if (!code) {
      return res.status(400).json({message: 'Missing authorization code'});
    }

    if (state !== '123') {
      return res.status(400).json({message: 'Invalid state'});
    }

    const clientId = process.env.XERO_CLIENT_ID;
    const clientSecret = process.env.XERO_CLIENT_SECRET;
    const redirectUri = 'https://demo.techsimba.in/JH-group-2/public/callback';
    const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString(
      'base64',
    );

    const tokenBody = new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectUri,
    });

    const tokenResponse = await axios.post(
      'https://identity.xero.com/connect/token',
      tokenBody.toString(),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: `Basic ${basicAuth}`,
        },
      },
    );

    const {access_token, refresh_token, expires_in} = tokenResponse.data;

    const connectionResponse = await axios.get(
      'https://api.xero.com/connections',
      {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      },
    );

    const tenant = connectionResponse.data?.[0];

    // Save these in DB / secure storage
    const payloadToStore = {
      access_token,
      refresh_token,
      expires_in,
      tenant_id: tenant?.tenantId,
      tenant_name: tenant?.tenantName,
      connected_at: new Date().toISOString(),
    };

    return res.json(payloadToStore);
  } catch (error) {
    return res.status(500).json({
      message: 'Xero connect failed',
      error: error.response?.data || error.message,
    });
  }
}
```

## 8. Security notes

- Do not store `client_secret` in the React Native app
- Perform token exchange and refresh on the backend
- Encrypt stored refresh tokens
- Use a random `state` value instead of hardcoded `123`
- Make sure the redirect URI in Xero developer settings exactly matches:

```text
https://demo.techsimba.in/JH-group-2/public/callback
```

## 9. Important 2026 scope note

Your URL currently uses broad scopes such as:

- `accounting.invoices`
- `accounting.contacts`
- `accounting.settings`
- `accounting.attachments`

Xero announced scope changes effective March 2, 2026. If this app was created on or after March 2, 2026, it may need the newer granular scopes instead of the older broad scopes. If the app was created before March 2, 2026, the current URL may still continue to work during Xero's migration window.

This is an inference from Xero's current FAQ and scope-migration guidance, so if authorization starts failing at the consent screen, the first thing to verify is whether this app now needs granular scopes.

## 10. Values to save in your database

Recommended fields:

- `xero_access_token`
- `xero_refresh_token`
- `xero_token_expires_at`
- `xero_tenant_id`
- `xero_tenant_name`
- `xero_scope`
- `xero_connected_at`

## Official references

- Xero OAuth FAQ: https://developer.xero.com/faq/oauth2
- Xero general FAQ: https://developer.xero.com/faq
- Xero custom integration FAQ: https://developer.xero.com/faq/custom-integration
- Xero custom development overview: https://developer.xero.com/custom-development

