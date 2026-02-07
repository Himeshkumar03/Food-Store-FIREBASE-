
import { auth, db ,  collection,
  getDocs,
  query,
  orderBy,
  addDoc,
  serverTimestamp,
  where,
  onAuthStateChanged
 } from "./firebase.js";

 
window.addEventListener("DOMContentLoaded", () => {
  const foodContainer = document.getElementById("vendorFoods");
  const searchInput = document.getElementById("foodSearch");
  const foodForm = document.getElementById("foodForm");

  if (!foodContainer || !foodForm) {
    console.error("Missing DOM elements for foods or form");
    return;
  }

  let allFoods = [];
  

  //  vendor logged hai check karraha hai

  onAuthStateChanged(auth, async (user) => {
    if (user) {
      await loadFoods(user.uid);
    } else {
      window.location.href = "login.html";
    }
  });

  
  async function loadFoods(vendorUid) {
    foodContainer.innerHTML = "<p>Loading foods...</p>";

    try {
      const foodsRef = collection(db, "foods");
      const q = query(
        foodsRef,
        where("vendorId", "==", vendorUid),
        orderBy("createdAt", "desc")
      );
      const snapshot = await getDocs(q);

      allFoods = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      displayFoods(allFoods);

    } catch (err) {
      console.error("Error loading foods:", err);
      foodContainer.innerHTML = "<p>Failed to load foods. Please try again.</p>";
    }
  }

  
  function displayFoods(foods) {
    if (foods.length === 0) {
      foodContainer.innerHTML = "<p>No food items available</p>";
      return;
    }

    foodContainer.innerHTML = "";
    foods.forEach(food => {
      foodContainer.innerHTML += `
        <div class="food-card">
          <img src="${food.image}" alt="${food.name}">
          <h4>${food.name}</h4>
          <p>₹${food.price}</p>
          <small>Vendor Food</small>
        </div>
      `;
    });
  }

  
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const term = e.target.value.toLowerCase();
      const filtered = allFoods.filter(f => f.name.toLowerCase().includes(term));
      displayFoods(filtered);
    });
  }

  // new food add karraha hai

  foodForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("foodName").value.trim();
    const price = Number(document.getElementById("foodPrice").value);
    const image = document.getElementById("foodImage").value.trim();
    const user = auth.currentUser;

    if (!user) return alert("User not logged in");

    try {
      await addDoc(collection(db, "foods"), {
        name,
        price,
        image,
        vendorId: user.uid,
        createdAt: serverTimestamp()
      });

      foodForm.reset();
      await loadFoods(user.uid); 
    } catch (err) {
      console.error("Error adding food:", err);
      alert("Failed to add food");
    }
  });
});
