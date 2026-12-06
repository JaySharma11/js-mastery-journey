async function getUser() {
    return { id: 1, name: "Jay" };
}

async function getOrders() {
    throw new Error("Orders API failed");
}

async function getNotifications() {
    return ["Welcome", "New message"];
}

async function loadDashboard() {
    const [user, order, notification] = await Promise.allSettled([
        getUser(), 
        getOrders(),
        getNotifications()
    ])

    if(user.status == 'fulfilled') {
        console.log(user.value);
    }
    else {
        console.log("Dashboard cannot load");
    }

    if(order.status == 'rejected') {
        console.log("Orders unavailable");
        // console.log(order.reason);
    }

    if(notification.status == 'fulfilled') {
        console.log(notification.value);
    }
    else {
        console.log("Notification unavailable");
    }
}

loadDashboard();