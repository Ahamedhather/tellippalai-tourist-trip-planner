function checkLogin() {
    const userId = localStorage.getItem("user_id");

    if (!userId) {
        alert("Please login first.");
        window.location.href = "login.html";
    }
}

function logoutUser() {
    localStorage.removeItem("user_id");
    localStorage.removeItem("full_name");

    alert("Logged out successfully.");
    window.location.href = "index.html";
}