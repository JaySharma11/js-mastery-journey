async function fetchUsers() {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/`);
        
    if(!response.ok) {
        throw new Error(`Unable to fetch API request - ${response.status}`);
    }

    return await response.json();

}

try {
    const api = await fetchUsers();

    console.log(api);
    console.log(api[0].name);
}
catch (err) {
    console.log("Failed to fetch API: ", err.message);
}
