# React Form Handling and Two-Way Binding

## 1. `onSubmit` and Event Object (`e`)

`onSubmit` is a React event handler that runs when a form is submitted, such as when the user clicks the Submit button or presses Enter.

```jsx
const submithandler = (e) => {
    e.preventDefault();
    console.log("Form Submitted");
};

<form onSubmit={(e) => {
    submithandler(e);
}}>
```

**How it works:**

1. The user submits the form.
2. React calls the arrow function and automatically passes the event object into `e`.
3. `submithandler(e)` passes the same event object to the `submithandler` function.
4. `e.preventDefault()` prevents the browser's default form-submission behavior, which typically refreshes or navigates the page.
5. `console.log()` prints the message in the browser console.

**Important points:**

- `e` is a parameter that receives the event object provided by React.
- `e.preventDefault()` lets us handle form submission without the browser performing its default action.
- We can simplify `onSubmit={(e) => submithandler(e)}` to `onSubmit={submithandler}` because React automatically passes the event object to the handler.

## 2. What Is Two-Way Binding?

Two-way binding means keeping the input field and React state synchronized.

- **Input → State:** When the user types, `onChange` updates the state.
- **State → Input:** When the state changes, `value` updates the displayed input value.

Example:

```jsx
import { useState } from "react";

const App = () => {
    const [name, setName] = useState("");

    const submithandler = (e) => {
        e.preventDefault();
        console.log("Submitted name:", name);
    };

    return (
        <form onSubmit={submithandler}>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
            />
            <button type="submit">SUBMIT</button>
        </form>
    );
};

export default App;
```

**How two-way binding works:**

1. The user types a name into the input.
2. `onChange` receives the event, and `e.target.value` gets the current input value.
3. `setName(e.target.value)` updates the React state.
4. `value={name}` keeps the input displaying the value stored in state.
5. When the form is submitted, `submithandler` accesses `name` and can use it for validation or sending data to a backend.

## 3. Why Do We Use Two-Way Binding?

Two-way binding makes input values easy to manage in React. It is useful for:

- Validating form data before submission.
- Displaying error messages while the user types.
- Enabling or disabling buttons based on input values.
- Accessing input data through React state.
- Preparing form data to send to a backend.

**Note:** Two-way binding is not mandatory for submitting a form. Without React state, we can still retrieve input values using `FormData` or refs.

## Quick Revision

- `onSubmit`: Handles form submission.
- `e`: Receives the event object provided by React.
- `e.preventDefault()`: Prevents the browser's default submission behavior.
- `onChange`: Detects changes in the input.
- `useState`: Stores and updates input data in React.
- `value={name}`: Connects the input value to React state.
- **Two-way binding:** Keeps the input field and React state synchronized.

**Remember:** Form submission handles the action; two-way binding manages the input data.