## User Data Management

### Problem statement

**Objective:** Implement a series of JavaScript functions in a provided template that fetches, sorts, filters, and displays a list of users. The aim is to achieve a dynamic user table that responds to user interactions.

**Background:** You have been provided with a template `script.js` file that contains several unfinished functions, and corresponding test cases in a separate file that will be used to validate your implementations. Your goal is to fill in the gaps in the provided code to make all the test cases pass.

**Tasks:**

1. **Fetch User Data**:
   - Complete the `fetchData(url)` function which should return a promise.
   - The function takes a URL as its argument. Your task is to fetch data from this URL and return the parsed JSON response.

2. **Sort Users**:
   - Complete the `sortUsers(users, order)` function.
   - The function should accept an array of user objects and an order (either `1` or `-1`).
   - If `order` is `1`, sort the users in ascending order based on their name.
   - If `order` is `-1`, sort the users in descending order based on their name.
   - Return the sorted users array.

3. **Filter Users by Name**:
   - Complete the `filterUsersByName(users, name)` function.
   - The function should accept an array of user objects and a string `name`.
   - Return an array of users whose name contains the string provided (case-insensitive).

4. **Display User Data**:
   - You have been provided with a `displayData(tbody, users)` function.
   - This function takes a DOM element (`tbody`) and an array of users. It will update the `tbody` element's inner HTML to display the users' data in tabular form.
   - Ensure the users' data is displayed in the format as provided in the function template.

5. **Event Listeners**:
   - In the `initializeApp()` function, two event listeners are waiting to be implemented:
     1. When a visitor clicks the `sortBtn` element, the displayed users should be ordered. Ascending order for the first click and descending order for the subsequent click.
     2. When a visitor inputs a name in the `nameFilter` element, the table should only display users associated with that name.

**Important:**

- The URL of the API to be fetched is: [https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)
- Always ensure the main functionality works for the primary properties: `id`, `name`, `username`, and `email`.
- The solution should not use any additional library outside the already named `package.json` file

**Evaluation Criteria:**

- Correctness: Does the solution work as expected?
- Clean Code: Is the solution readable, maintainable, and scalable?

**Submission:**

Provide the filled-in `script.js` file. Ensure all functions are correctly implemented and the table behaves dynamically according to user interactions.

**Desired Result:**

![](https://apse1-uc.hackerearth.com/he-public-data/ckeditor/user%20data276ad14.gif)

### Framework details

**API**: nodejs
