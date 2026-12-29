let sortOrder = 1;
let users = [];
const toast = document.querySelector('[data-js="toast"]');
const myUrl = "https://jsonplaceholder.typicode.com/users";

//complete the fetchData function
async function fetchData(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error(error);
    addToast(error.message);
    return { error: true, message: " error.message" };
  }
}

const addToast = (message) => {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
};

//complete the sortUsers function
// users is the array of users and order can be 1 or -1, which means order ascending or descending respectively
function sortUsers(users, order) {
  // write your code here
  return users.slice().sort((a, b) => {
    if (order === 1) {
      return a.name.localeCompare(b.name);
    }

    return b.name.localeCompare(a.name);
  });
}

//Implement a function that select users with the name input
function filterUsersByName(users, name) {
  // write your code here
  if (!name) {
    return users;
  }

  const lowerCaseName = name.toLowerCase();

  return users.filter((user) =>
    user.name.toLowerCase().includes(lowerCaseName),
  );
}

function displayData(tbody, users) {
  tbody.innerHTML = users
    .map(
      (user) => `
    <tr>
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.username}</td>
        <td>${user.email}</td>
    </tr>
  `,
    )
    .join("");
}

async function initializeApp() {
  const tbody = document.getElementById("table-body");
  const sortBtn = document.getElementById("sort");
  const nameFilter = document.getElementById("nameFilter");

  users = await fetchData(myUrl);
  displayData(tbody, users);

  // when a visitor click the sortBtn element, the users should be ordered ascending in the first click, and descending in the second click
  sortBtn.addEventListener("click", () => {
    // write your code here
    users = sortUsers(users, sortOrder);
    sortOrder = sortOrder * -1;

    const filteredUsers = filterUsersByName(users, nameFilter.value);

    displayData(tbody, filteredUsers);
  });

  // when a visitor fill the name in the nameFilter element, the table should only show users asociated to this name
  nameFilter.addEventListener("input", (event) => {
    // write your code here
    const filteredUsers = filterUsersByName(users, event.target.value);

    displayData(tbody, filteredUsers);
  });
}

if (typeof document !== "undefined") {
  initializeApp();
}

module.exports = { fetchData, sortUsers, filterUsersByName, displayData };
initializeApp();
