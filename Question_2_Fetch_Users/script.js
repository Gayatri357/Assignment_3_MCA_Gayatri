// Assignment 3 - Question 2: Fetch Users from an API

async function getUsers() {
    const usersContainer = document.getElementById("usersContainer");
    const message = document.getElementById("message");
    const fetchButton = document.getElementById("fetchButton");

    // Show loading message before fetching data
    message.textContent = "Loading users...";
    message.style.color = "#2457a7";
    usersContainer.innerHTML = "";
    fetchButton.disabled = true;

    try {
        // Fetch user information from the API
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        // Check whether the API request was successful
        if (!response.ok) {
            throw new Error("Unable to fetch users. Please try again.");
        }

        // Convert API response into JavaScript data
        const users = await response.json();

        // Display each user's information in a separate card
        users.forEach(user => {
            const card = document.createElement("article");
            card.className = "user-card";

            const name = document.createElement("h2");
            name.textContent = user.name;

            const email = document.createElement("p");
            email.textContent = `Email: ${user.email}`;

            const phone = document.createElement("p");
            phone.textContent = `Phone: ${user.phone}`;

            card.appendChild(name);
            card.appendChild(email);
            card.appendChild(phone);
            usersContainer.appendChild(card);
        });

        message.textContent = `Successfully loaded ${users.length} users.`;
        message.style.color = "green";
    } catch (error) {
        // Display an error message if something goes wrong
        message.textContent = `Error: ${error.message}`;
        message.style.color = "red";
    } finally {
        fetchButton.disabled = false;
    }
}
