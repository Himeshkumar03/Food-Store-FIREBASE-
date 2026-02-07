import { auth, db, createUserWithEmailAndPassword, doc, setDoc } from "./firebase.js";

const signupBtn = document.getElementById("signupBtn");

signupBtn.addEventListener("click", async () => {

    const fullName = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const restaurant = document.getElementById("restaurant")?.value.trim() || "";
    const vendorCode = document.getElementById("vendorCode")?.value.trim() || "";

    
    if (!fullName || !email || !password) {
        return Swal.fire("Error", "Please fill all required fields", "error");
    }

    // (Special Key Logicvfor vender)

    let role = "user";
    if (vendorCode === "foodvender") {
        role = "vendor";
    }

    try {
        
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        const userId = userCred.user.uid;

        
        if (role === "user") {
            await setDoc(doc(db, "users", userId), {
                fullName,
                email,
                role,
                createdAt: new Date()
            });
        } else {
            
            await setDoc(doc(db, "vendors", userId), {
                fullName,
                email,
                restaurant,
                role,
                isVerified: false,   
                requestSent: true,   
                createdAt: new Date()
            });
        }

        
        Swal.fire({
            icon: "success",
            title: "Account Created!",
            text: role === "vendor" ? "Your request has been sent to Admin." : `Welcome, ${fullName}!`,
            confirmButtonColor: "#ff5a5f"
        }).then(() => {
            window.location.href = "./login.html";
        });

    } catch (err) {
        Swal.fire("Signup Failed", err.message, "error");
    }
});