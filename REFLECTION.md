# Week 1 reflection

1. What is the difference between building a UI imperatively (plain DOM code) and
   declaratively (React)?
   -react is a tools for coding to be easier compared to imperatively ,need to do most of the coding step by step to change page and many more.
2. Why must a component name start with a capital letter?
   -to differentiate and help react to know which is html tag and my component
3. What does a fragment <>...</> do, and why not just use a <div>?
   fragment add nothing to the page while div add an extra box to the page
4. Name one benefit of splitting the UI into small components
   -make it easier to read ,fix and reuse

## Week 6

1. Explain, step by step, what happens from the moment you click
   Place order until the new order appears on your Orders page.
   Name the functions in your own code that run, and say why you
   never call setOrders yourself.
   -When I click "Place order" on the cart/checkout flow, `handleSubmit` in `CheckoutForm` runs validation first and then calls `onPlaceOrder(values)` (wired up in `CartPage` via `placeOrders` in `src/services/orders.js`). Inside `placeOrders`, my cart items are grouped by `vendorId` using a `Map` so one order document is created per vendor inside a single Firestore `writeBatch`. Each order is saved with `studentUid`, `studentName`, `mahallah`, `pickupTime`, `vendorId`, `vendorName`, `items`, `total`, `status: "Received"`, and `createdAt: serverTimestamp()`, and then committed with `await batch.commit()`. After that, the cart is cleared and navigating to `/orders` mounts `OrdersPage`, which uses `useMyOrders` calling `subscribeToMyOrders` to attach a real-time `onSnapshot` listener filtered by `studentUid` and sorted newest first. I never call `setOrders` manually because Firestore's `onSnapshot` callback is the single source of truth—calling `setOrders` myself would risk overwriting live server updates or getting out of sync when status changes, pickup times update, or orders are deleted in Firestore.
2. Why is orders a top-level collection, and why does each order
   copy vendorName and each item’s name and price instead of
   storing only IDs?
   -Making `orders` a top-level collection in Firestore makes it much cleaner to query and manage order documents directly by `studentUid` and later by vendor (or order ID) without digging through nested vendor or user subcollections. It also lets me perform batch writes (`writeBatch`) across separate order documents cleanly and update or delete an order (`updateDoc` / `deleteDoc`) using its own document ID. Storing a snapshot of `vendorName` along with each item's `name` and `price` inside the order avoids extra Firestore reads just to display order history, and more importantly, it preserves what the student actually ordered and paid at checkout time. If a vendor later renames a menu item, changes its price, or removes it from the menu, past orders still show accurate historical details instead of changing retroactively.
3. Your personal feature: which Firestore path and fields hold its
   data, and which line of your code reads it? Paste that line.
   -My personal feature (last digit `5`: daily special with live countdown) uses the Firestore subcollection path `vendors/{vendorId}/menu/{itemId}` with the fields `special` (boolean `true`) and `specialEndsAt` (a Firestore `Timestamp`). `subscribeToDailySpecials` in `src/services/vendors.js` queries `collectionGroup(db, "menu")` with `where("special", "==", true)` via `onSnapshot` so changes in the console update the UI live. In `src/components/DailySpecial.jsx`, the line that reads the timestamp is:
   `const targetMs = endsAt?.toMillis ? endsAt.toMillis() : 0;`
   This converts the Firestore `Timestamp` into milliseconds so `DailySpecial` can tick down the remaining hours, minutes, and seconds every second and react immediately if `specialEndsAt` is updated in Firestore.

### Bug Note

While testing live order status updates, the progress tracker stayed grey even after I changed an order's `status` to `Preparing` in the Firebase Console. The cause was an accidental trailing space inside the string (`"Preparing "`), which prevented it from matching `"Preparing"` in `OrderStatus.jsx`. Editing the field in Firestore to remove the extra space (and trimming the status value) fixed it immediately so the live status badge updated on screen.
