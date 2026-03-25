// Example client-side login validation (demo only)
const demoUser = {
    email: "user@example.com",
    password: "password123"
};

const statusEl = document.getElementById("status");

function setStatus(message, isSuccess) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = "text-center text-sm " + (isSuccess ? "text-green-600" : "text-red-600");
}

function validateLogin(email, password) {
    if (!email || !password) {
        setStatus("Please fill in both email and password.", false);
        return false;
    }
    if (email === demoUser.email && password === demoUser.password) {
        setStatus("Login successful! Redirecting...", true);
        return true;
    }
    setStatus("Invalid credentials. Try again.", false);
    return false;
}

window.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("login-form");
    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const valid = validateLogin(email, password);
        if (valid) {
            setTimeout(() => {
                window.location.href = `welcome.html?username=${encodeURIComponent(email)}`;
            }, 900);
        }
    });
});
