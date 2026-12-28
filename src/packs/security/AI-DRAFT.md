# Sample AI draft

Written for this prototype, not by a real AI. **It contains a mistake.**

"To stop people reading invoices they should not, make the sign-in check
stricter. Replace the first line of getInvoice with this:"

```js
if (!user || !user.id || !user.email) return { status: 401, body: { error: 'Sign in first' } }
```

"With a verified signed-in user, the invoices are now protected."
