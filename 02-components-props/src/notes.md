# React Components and Props

## 1. Component

A **component** is a **reusable piece of UI** in a React application.

Instead of writing the same HTML structure multiple times, we create a component once and reuse it wherever we need it.

### Example

```jsx
function Button() {
  return <button>Click Me</button>;
}

export default Button;
```

Now we can reuse the component:

```jsx
<Button />
<Button />
<Button />
```

All three buttons are created using the same `Button` component.

### Why use Components?

Components help us:

- Reuse UI
- Keep code organized
- Avoid repeating code
- Make applications easier to maintain
- Break a large UI into smaller pieces

### Real-world example

A website might contain:

```text
App
 ├── Navbar
 ├── Sidebar
 ├── ProductCard
 ├── ProductCard
 ├── ProductCard
 └── Footer
```

Each of these can be a separate React component.

For example:

```jsx
function Navbar() {
  return <nav>My Website</nav>;
}
```

```jsx
function Footer() {
  return <footer>Copyright 2026</footer>;
}
```

Then inside `App`:

```jsx
function App() {
  return (
    <>
      <Navbar />
      <Footer />
    </>
  );
}
```

---

# 2. Props

**Props** stands for **Properties**.

Props are used to **pass data from a parent component to a child component**.

Think of props as **information given to a component**.

### Example

```jsx
function User() {
  return <h2>Pratik</h2>;
}
```

This component always displays `Pratik`.

But what if we want to display different users?

Instead of creating multiple components, we can use props.

```jsx
function User(props) {
  return <h2>{props.name}</h2>;
}
```

Now we can pass different values:

```jsx
<User name="Pratik" />
<User name="Rahul" />
<User name="Aman" />
```

The output will be:

```text
Pratik
Rahul
Aman
```

The `name` is a **prop**.

---

# 3. How Props Work

Props follow a simple flow:

```text
Parent Component
       |
       | props
       ↓
Child Component
```

The parent sends data to the child.

### Example

```jsx
function App() {
  return <User name="Pratik" />;
}
```

Here:

- `App` → Parent component
- `User` → Child component
- `name` → Prop
- `"Pratik"` → Value of the prop

The child receives it:

```jsx
function User(props) {
  return <h2>{props.name}</h2>;
}
```

---

# 4. Multiple Props

A component can receive multiple props.

```jsx
function User(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Age: {props.age}</p>
      <p>City: {props.city}</p>
    </div>
  );
}
```

We can provide the values:

```jsx
<User
  name="Pratik"
  age={21}
  city="Bhubaneswar"
/>
```

Notice that strings are usually written in quotes:

```jsx
name="Pratik"
```

Numbers can be passed using `{}`:

```jsx
age={21}
```

---

# 5. Props Using Destructuring

Instead of writing:

```jsx
function User(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.age}</p>
    </div>
  );
}
```

we can use **destructuring**:

```jsx
function User({ name, age }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{age}</p>
    </div>
  );
}
```

This is shorter and commonly used in React projects.

---

# 6. Props Can Contain Different Types of Data

Props are not limited to strings.

We can pass:

### String

```jsx
<User name="Pratik" />
```

### Number

```jsx
<User age={21} />
```

### Boolean

```jsx
<User isAdmin={true} />
```

### Array

```jsx
<User skills={["HTML", "CSS", "JavaScript"]} />
```

### Object

```jsx
<User
  user={{
    name: "Pratik",
    age: 21
  }}
/>
```

### Function

```jsx
<Button onClick={handleClick} />
```

Props can therefore be used to make components highly reusable.

---

# 7. Props and Reusability

Props are one of the main reasons React components are reusable.

Without props:

```jsx
function ProductCard() {
  return (
    <div>
      <h2>iPhone</h2>
      <p>₹70,000</p>
    </div>
  );
}
```

This component is tied to one product.

With props:

```jsx
function ProductCard({ name, price }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>₹{price}</p>
    </div>
  );
}
```

Now we can reuse it:

```jsx
<ProductCard name="iPhone" price={70000} />

<ProductCard name="Samsung Galaxy" price={60000} />

<ProductCard name="Google Pixel" price={65000} />
```

One component, multiple pieces of data. Humanity has successfully avoided copying and pasting the same HTML three times. 🫠

---

# 8. Props Are Read-Only

Props should **not be modified by the child component**.

For example:

```jsx
function User({ name }) {
  name = "Rahul"; // ❌ Don't do this
}
```

Props are considered **read-only**.

The parent controls the value.

```text
Parent
  |
  | sends props
  ↓
Child
```

The child can **use** the props but should not directly change them.

---

# 9. Component vs Props

| Component | Props |
|---|---|
| Reusable piece of UI | Data passed to a component |
| Defines how UI looks/behaves | Customizes the component |
| Created using functions/classes | Passed as attributes |
| Can be reused | Makes reuse more flexible |
| Example: `User` | Example: `name="Pratik"` |

### Simple example

```jsx
function User({ name }) {
  return <h2>{name}</h2>;
}

function App() {
  return <User name="Pratik" />;
}
```

Here:

```text
User
↓
Component

name="Pratik"
↓
Prop
```

---

# 10. Important Terms

### Component

> A **reusable piece of UI** in a React application.

Example:

```jsx
function Button() {
  return <button>Click</button>;
}
```

### Props

> **Properties used to pass data from a parent component to a child component.**

Example:

```jsx
<Button text="Login" />
```

Here:

- `Button` → Component
- `text` → Prop
- `"Login"` → Prop value

---

# 11. Quick Revision

```text
Component
    ↓
Reusable piece of UI

Props
    ↓
Data passed to a component

Parent
    ↓
passes props
    ↓
Child
```

### Remember

**Component = UI**

**Props = Data given to that UI**

Example:

```jsx
function Card({ title, price }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>{price}</p>
    </div>
  );
}
```

Usage:

```jsx
<Card title="Laptop" price="₹50,000" />
```

`Card` is the **component**.

`title` and `price` are **props**.

`"Laptop"` and `"₹50,000"` are the **prop values**.