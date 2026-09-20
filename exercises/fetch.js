// function getUser(link) {
//     return fetch(link)
//     .then(response => {
//         if(!response.ok) {
//             throw new Error(`HTTP Error: ${response.status} `);
//         }

//         return response.json();
//     })
//     .then(data => {
//         console.log("User:", data);
//         return data;
//     })
//     .catch(error => {
//         console.log("Error:", error.message);
//         return error;
//     })
// }

async function getUser(link) {
    
    const response = await fetch(link);

    if(!response.ok) {
        throw new Error(`Error: ${response.status}`);
    }

    const data = await response.json();
    console.log("User:", data);
    return data;
}

let link = "https://jsonplaceholder.typicode.com/users/1";

try {
    getUser(link);
    console.log("A");
}
catch (error) {
    console.log("Error:", error.message);
}