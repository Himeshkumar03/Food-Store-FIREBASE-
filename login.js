
import { auth, db, signInWithEmailAndPassword, doc, getDoc, updateDoc, serverTimestamp } from "./firebase.js";


const loginForm = document.getElementById("loginForm");


loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  try {
    
    const userCred = await signInWithEmailAndPassword(auth, email, password);
    const uid = userCred.user.uid;

    
    const userDoc = await getDoc(doc(db, "users", uid));
    const vendorDoc = await getDoc(doc(db, "vendors", uid));

    
    if (userDoc.exists()) {
      const role = userDoc.data().role || "user";

      if (role === "admin") {
        Swal.fire({
          icon: "success",
          title: "Welcome Admin!",
          text: `Hello ${userDoc.data().fullName || "Admin"}`
        }).then(() => {
          window.location.href = "/admin.html";
        });
      } else {
        

        Swal.fire({
          icon: "success",
          title: "Login Successful",
          text: `Welcome ${userDoc.data().fullName || "User"}`
        }).then(() => {
          window.location.href = "/index.html";
        });
      }

    } 

    else if (vendorDoc.exists()) {
      const vendorData = vendorDoc.data();

      
      if (!vendorData.isVerified) {
        
        if (!vendorData.requestSent) {
          await updateDoc(doc(db, "vendors", uid), {
            requestSent: true,
            requestedAt: serverTimestamp()
          });
        }

        Swal.fire({
          icon: "info",
          title: "Pending Approval",
          text: "Your verification request has been sent to the admin. Please wait for approval."
        });

        await auth.signOut();
        return;
      }

      
      Swal.fire({
        icon: "success",
        title: "Welcome Vendor!",
        text: `Hello ${vendorData.fullName}`
      }).then(() => {
        window.location.href = "/vender.html";
      });
    } 
    
    else {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "No account found with this email."
      });
      auth.signOut();
    }

  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Login Error",
      text: error.message
    });
  }
});
