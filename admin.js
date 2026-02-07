import { 
    db, 
    collection, 
    query, 
    where, 
    updateDoc, 
    doc 
} from "./firebase.js";

// Version theek kar di: 12.80 -> 12.8.0
import { onSnapshot } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

const pendingContainer = document.getElementById("pending-vendors");

function listenPendingVendors() {
    console.log("Database connection check:", db);

    try {
        const vendorsRef = collection(db, "vendors");
        
        // Query: Sirf pending vendors
        const q = query(vendorsRef, where("isVerified", "==", false));

        onSnapshot(q, (snapshot) => {
            console.log("Data loaded! Count:", snapshot.size);
            pendingContainer.innerHTML = "";

            if (snapshot.empty) {
                pendingContainer.innerHTML = "<p class='empty-msg'>No pending vendor requests.</p>";
                return;
            }

            snapshot.forEach((docSnap) => {
                const data = docSnap.data();
                const vendorId = docSnap.id;

                const card = document.createElement("div");
                card.className = "vendor-card";
                card.innerHTML = `
                    <div class="vendor-details">
                        <h4>${data.fullName || 'No Name'}</h4>
                        <p><strong>Store:</strong> ${data.restaurant || 'N/A'}</p>
                        <p><strong>Email:</strong> ${data.email}</p>
                    </div>
                    <div class="admin-actions">
                        <button class="approve-btn" id="app-${vendorId}">Approve</button>
                    </div>
                `;
                pendingContainer.appendChild(card);

                // Approve Button Logic
                document.getElementById(`app-${vendorId}`).onclick = async () => {
                    try {
                        await updateDoc(doc(db, "vendors", vendorId), { 
                            isVerified: true 
                        });
                        
                    
                        Swal.fire({
                            title: "Approved!",
                            text: "Vendor Approved successfully!",
                            icon: "success"
                        });
                    } catch (err) {
                        console.error("Approval error:", err);
                    }
                };
            });
        });
    } catch (error) {
        console.error("Firestore error:", error);
    }
}

window.onload = listenPendingVendors;