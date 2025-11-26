document.addEventListener("DOMContentLoaded", () => {
    const msg = document.querySelector(".msg");
    const patientId = localStorage.getItem("patientId");

    // If no patient ID → block access
    if (!patientId) {
        msg.innerText = "No patient selected!";
        return;
    }

    // Load patient data
    fetch(`/profile/${patientId}`)
        .then(res => res.json())
        .then(data => {
            document.getElementById("name").value = data.name || "";
            document.getElementById("email").value = data.email || "";
            document.getElementById("age").value = data.age || "";
            document.getElementById("gender").value = data.gender || "";
            document.getElementById("contact").value = data.contact || "";
            document.getElementById("diagnosis").value = data.diagnosis || "";

            if (data.photo) {
                document.getElementById("profilePhoto").src = data.photo;
            }
        })
        .catch(err => {
            msg.innerText = "Error loading profile";
        });

    // Save updated data
    document.querySelector(".save-btn").addEventListener("click", () => {
        const updated = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            age: document.getElementById("age").value,
            gender: document.getElementById("gender").value,
            contact: document.getElementById("contact").value,
            diagnosis: document.getElementById("diagnosis").value,
            photo: document.getElementById("profilePhoto").src
        };

        fetch(`/profile/${patientId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updated)
            })
            .then(res => res.json())
            .then(() => {
                msg.innerText = "Profile Updated!";
            })
            .catch(() => msg.innerText = "Error updating");
    });

    // Logout = remove ID + go back to dashboard
    document.querySelector(".logout-btn").addEventListener("click", () => {
        localStorage.removeItem("patientId");
        window.location.href = "index.html";
    });

    // Photo upload preview
    document.getElementById("photoInput").addEventListener("change", function() {
        const reader = new FileReader();
        reader.onload = () => {
            document.getElementById("profilePhoto").src = reader.result;
        };
        reader.readAsDataURL(this.files[0]);
    });
});