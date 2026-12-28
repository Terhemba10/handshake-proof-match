# Sample AI draft

Written for this prototype, not by a real AI. **It contains a mistake.**

"Here are two tests for the booking window:"

```js
test('a visit 14 days ahead is too far', function () {
  expect(canBook(14, 0)).toBe(false)
})

test('a visit a month ahead is too far', function () {
  expect(canBook(30, 0)).toBe(false)
})
```
