
# Export and Import in JavaScript

JavaScript modules provide two ways to share values between files:

- **Default Export**
- **Named Export**

## Default Export

Used when a file has one main value to export.

**app.js**
```js
const user = "Pratik";

export default user;
```

**script.js**
```js
import username from "./app.js";

console.log(username);
```

---

## Named Export

Used when you want to export multiple values with their names.

**app.js**
```js
export const arr = [10, 20, 30, 40];
export const age = 21;
```

**script.js**
```js
import { arr, age } from "./app.js";

console.log(arr);
console.log(age);
```

```js
// Default
export default user;
import username from "./app.js";
```

```js
// Named
export const arr = [];
import { arr } from "./app.js";
```

**Default → no `{}`**  
**Named → `{}`**   