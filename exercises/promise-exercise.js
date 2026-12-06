
async function getUser() {
    fetch("https://jsonplaceholder.typicode.com/users/1")
        .then(response => {
            if (!response.ok) {
                throw new Error("User API failed");
            }
            return response.json();
        })
        .then(data => {
            return data;
        });
}

async function getOrders() {
    return fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then(response => response.json());
}

async function loadDashboard() {
    try {
        const [user, orders] = await Promise.allSettled([getUser(), getOrders()]);

        console.log("User:", user.name);
        console.log("Orders:", orders);
    } catch (error) {
        console.log("Dashboard error:", error.message);
    }
}

loadDashboard();
