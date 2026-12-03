# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1

- Tool(s): claude
- What I asked for:Help checking and installing Node.js, Git and VS Code on Windows. Why $ node -v failed.
- What I kept, changed or rejected, and why: I kept the commands and the explanations of Git.
- One thing the AI got wrong and how I fixed it: none

## Week 2

- Tool(s): claude
- What I asked for: How to convert MenuItemCard to use props. How to switch vendors with useState in VendorCard and App.
- What I kept, changed or rejected, and why: I kept the structure from the lab sheet,I changed the data to my own restaurant, and I checked that the badge went up.
- One thing the AI got wrong and how I fixed it: none

## Week 3

- Tool(s): claude
- What I asked for: An explanation of setInterval and clearInterval for r the Daily special countdown (my personal feature) .
- What I kept, changed or rejected, and why: I kept the structure and wrote the TODO parts myself (for example handleChangeQty, handleRemove, the total and the validation rules).
- One thing the AI got wrong and how I fixed it: none

## Week 4

- Tool(s): Claude
- What I asked for: how to gets the cart from useCart() intead of an onAdd prop
- What I kept, changed or rejected, and why: i change it into onClick={() => addToCart(item)}
,also i make dailyspecials on the homepage linking to its vendor page
"<p className="muted">
From <Link to={`/vendor/${vendor.id}`}>{vendor.name}</Link>
</p>"
- One thing the AI got wrong and how I fixed it: ...

## Week 5

- Tool(s): Claude
- What I asked for:why my web page goes blank after i run the code
- What I kept, changed or rejected, and why: i forgot to import :"
  import LoginPage from "./pages/LoginPage.jsx";
  import RegisterPage from "./pages/RegisterPage.jsx";
  import ProtectedRoute from "./components/ProtectedRoute.jsx";"
  in the App.jsx
- One thing the AI got wrong and how I fixed it: ...

## Week 6

- Tool(s): Gemini
- questions asked:
- Why my web page goes blank after running the code
- Why the order status tracker stays grey and how to fix it
- What I kept, changed or rejected, and why:I forgot to import `LoginPage`, `RegisterPage`, and `ProtectedRoute` in `App.jsx` and fixed those imports; I removed the trailing space in `"Preparing "` in Firestore so the status badge matched; I added `special: true` and `specialEndsAt` on an existing menu item in Firestore
- One thing the AI got wrong and how I fixed it: none
