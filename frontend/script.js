fetch("http://localhost:3000/funnel")
.then(res => res.json())
.then(data => {

console.log(data) // helps debug

// Update KPI cards
document.getElementById("views").innerText = data.totalUsers
document.getElementById("carts").innerText = data.cartUsers
document.getElementById("purchases").innerText = data.purchaseUsers

document.getElementById("vcr").innerText = data.viewToCartRate + "%"
document.getElementById("cpr").innerText = data.cartToPurchaseRate + "%"


// Create chart
const ctx = document.getElementById("funnelChart")

new Chart(ctx, {

type: "bar",

data: {
labels: ["Views", "Cart", "Purchase"],
datasets: [{
label: "Users",
data: [
data.totalUsers,
data.cartUsers,
data.purchaseUsers
],
backgroundColor: [
"green",
"orange",
"blue"
]
}]
},

options: {
responsive: true
}

})
// Generate Insights

let insights = ""

if (data.viewToCartRate > 70) {
insights += "• High user engagement: Most users add products to the cart after viewing items.<br>"
} else {
insights += "• Product engagement is moderate. Product pages may need improvement.<br>"
}

if (data.cartToPurchaseRate > 80) {
insights += "• Checkout process is very efficient with minimal cart abandonment.<br>"
} else {
insights += "• Many users abandon carts. Checkout flow may need optimization.<br>"
}

let dropOff = data.cartUsers - data.purchaseUsers

insights += "• Approximately " + dropOff + " users dropped off between cart and purchase.<br>"

insights += "• View → Cart Conversion Rate: " + data.viewToCartRate + "%<br>"
insights += "• Cart → Purchase Conversion Rate: " + data.cartToPurchaseRate + "%<br>"

document.getElementById("insights").innerHTML = insights
})
