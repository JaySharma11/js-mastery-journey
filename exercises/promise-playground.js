// // // Task 1

// // function waitonesecond() {
// //     const prom = new Promise((resolve) => {
// //         setTimeout(() => {
// //             resolve()
// //         }, 1000);
// //     });
// //     return prom;    
// // }

// // waitonesecond().then(() => {
// //     console.log("1 second passed!");
// // })


// // //Task 2

// // function simulateApiCall() {
// //     return new Promise((resolve) => {
// //         setTimeout(() => {
// //             resolve({
// //                 success: true,
// //                 data: ["HTML", "CSS", "Javascript"]
// //             })
// //         }, 2000)
// //     })
// // }


// // simulateApiCall().then((result) => {
// //     console.log(result);
// // })


// // Task 3

// function loadUser() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve({
//                 id: 1,
//                 name: "Jay"
//             })
//         }, 1000)
//     })
// }


// function loadTasks() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve([
//                 "Learn JS",
//                 "Learn React",
//                 "Build Project"
//             ])
//         }, 1000)
//     })
// }


// loadUser().then((result) => {
//     console.log(result);
//     return loadTasks();
// })
// .then((result) => {
//     console.log(result);
// })


// Task 4

function simulateApiCall2(shouldfail) {
    return new Promise((resolve, reject) => { 
        if (!shouldfail) { 
            setTimeout(() => { 
                reject("Network Error");  
            }, 1000) 
        } 
        else { 
             resolve({
                success: true
             });
        } 
    })
} 

simulateApiCall2(false).then((data) => {
    console.log(data);
})
.catch(error => { 
    console.log(error); 
})


