import { auth, db, collection, getDocs, onAuthStateChanged , signOut } from "./firebase.js";


let currentUser = null;
const foodContainer = document.getElementById("vendorFoods");
const welcomeText = document.getElementById("welcomeText");


onAuthStateChanged(auth, (user) => {
    if (user) {
        currentUser = user;
        
        
        const nameToShow = user.displayName || user.email.split('@')[0];
        welcomeText.innerText = `Welcome, ${nameToShow}`;
        
        loadAllFoods();
    } else {
        
        window.location.href = "login.html";
    }
});

//  FOODS CARD FUNCTION

async function loadAllFoods() {
    foodContainer.innerHTML = "<p>Loading delicious food...</p>";

    try {
        const querySnapshot = await getDocs(collection(db, "foods"));
        foodContainer.innerHTML = ""; 

        if (querySnapshot.empty) {
            foodContainer.innerHTML = "<p>No food available at the moment.</p>";
            return;
        }

        querySnapshot.forEach((doc) => {
            const food = doc.data();
            const card = document.createElement("div");
            card.className = "food-card";
            
            card.onclick = () => processOrder(food.name);

            card.innerHTML = `
                <img src="${food.image || 'https://via.placeholder.com/300'}" alt="${food.name}">
                <h4>${food.name}</h4>
                <p class="price">Rs. ${food.price}</p>
                <span class="vendor-tag">📍 ${food.restaurantName || "FreshBite Partner"}</span>
                <button class="order-btn">Order Now</button>
            `;
            foodContainer.appendChild(card);
        });
    } catch (error) {
        console.error("Error:", error);
        Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to load menu!' });
    }
}

function processOrder(foodName) {
    if (!currentUser) {
        Swal.fire({
            title: 'Login Required',
            text: "Please login to place an order!",
            icon: 'warning',
            confirmButtonColor: '#ff5a5f',
            confirmButtonText: 'Login Now'
        }).then((res) => { if(res.isConfirmed) window.location.href = "login.html"; });
    } else {
        Swal.fire({
            title: 'Order Placed!',
            text: `Hey ${currentUser.displayName || 'there'}! Your order for ${foodName} is confirmed.`,
            icon: 'success',
            confirmButtonColor: '#ff5a5f'
        });
    }
}

/* 4. EASY SEARCH LOGIC */
document.getElementById("foodSearch").addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    const cards = document.querySelectorAll(".food-card");

    cards.forEach(card => {
        const title = card.querySelector("h4").innerText.toLowerCase();
        card.style.display = title.includes(term) ? "block" : "none";
    });
});


//  signout button 

const logoutBtn = document.getElementById("logoutBtn");


if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        Swal.fire({
            title: 'Sign Out?',
            text: "Are you sure you want to logout from your account?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ff5a5f',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, Logout',
            cancelButtonText: 'Cancel'
        }).then((result) => {
            if (result.isConfirmed) {
                // Firebase signOut method
                signOut(auth)
                    .then(() => {
                        // Account session remove honay ke baad ka message
                        Swal.fire({
                            title: 'Logged Out!',
                            text: 'Removing account session...',
                            icon: 'success',
                            timer: 1500,
                            showConfirmButton: false
                        });

                        // Dashboard se redirect hone se pehle halka sa wait taake smooth lage
                        setTimeout(() => {
                            window.location.href = "./login.html";
                        }, 1500);
                    })
                    .catch((error) => {
                        console.error("Logout Error:", error);
                        Swal.fire('Error', 'Logout failed!', 'error');
                    });
            }
        });
    });
}