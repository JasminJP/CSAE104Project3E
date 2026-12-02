
document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTS
    const splash = document.getElementById("splashScreen");

    const loginScreen = document.getElementById("loginScreen");
    const registerScreen = document.getElementById("registerScreen");
    const welcomeScreen = document.getElementById("welcomeScreen");

    const siteContent = document.getElementById("siteContent");
    const themeToggle = document.getElementById("themeToggle");

    // =========================
    // LIGHT AND DARK MODE
    // =========================

    const savedTheme = localStorage.getItem("cnhs-theme") || "light";

    document.documentElement.dataset.theme = savedTheme;

    function updateThemeButton() {
        const darkMode =
            document.documentElement.dataset.theme === "dark";

        themeToggle.textContent = darkMode
            ? "Light Mode"
            : "Dark Mode";
    }

    updateThemeButton();

    themeToggle.addEventListener("click", () => {

        const currentTheme =
            document.documentElement.dataset.theme;

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        document.documentElement.dataset.theme = newTheme;

        localStorage.setItem("cnhs-theme", newTheme);

        updateThemeButton();
    });

    // =========================
    // SCREEN NAVIGATION
    // =========================

    function closeAuthScreens() {

        loginScreen.hidden = true;
        registerScreen.hidden = true;
        welcomeScreen.hidden = true;

        siteContent.style.display = "block";
    }

    function showScreen(screen) {

        siteContent.style.display = "none";

        loginScreen.hidden = true;
        registerScreen.hidden = true;
        welcomeScreen.hidden = true;

        screen.hidden = false;
    }

    // =========================
    // GET REGISTERED USERS
    // =========================

    function getUsers() {

        try {
            return JSON.parse(
                localStorage.getItem("cnhs-users") || "[]"
            );
        } catch {
            return [];
        }
    }

    // =========================
    // OPEN LOGIN
    // =========================

    document.getElementById("navLogin")
        .addEventListener("click", () => {

            document.getElementById("logMsg").textContent = "";

            showScreen(loginScreen);
        });

    // =========================
    // OPEN REGISTER
    // =========================

    document.getElementById("navRegister")
        .addEventListener("click", () => {

            document.getElementById("regMsg").textContent = "";

            showScreen(registerScreen);
        });

    // =========================
    // BACK TO HOME
    // =========================

    document.getElementById("loginBackHome")
        .addEventListener("click", closeAuthScreens);

    document.getElementById("registerBackHome")
        .addEventListener("click", closeAuthScreens);

    // =========================
    // SWITCH TO REGISTER
    // =========================

    document.getElementById("showRegister")
        .addEventListener("click", () => {

            document.getElementById("regMsg").textContent = "";

            showScreen(registerScreen);
        });

    // =========================
    // SWITCH TO LOGIN
    // =========================

    document.getElementById("showLogin")
        .addEventListener("click", () => {

            document.getElementById("logMsg").textContent = "";

            showScreen(loginScreen);
        });

    // =========================
    // REGISTRATION
    // =========================

    document.getElementById("regForm")
        .addEventListener("submit", (event) => {

            event.preventDefault();

            const form = event.currentTarget;

            const name = form.elements.name.value.trim();

            const email = form.elements.email.value
                .trim()
                .toLowerCase();

            const password = form.elements.password.value;

            const confirmPassword = form.elements.confirm.value;

            const message = document.getElementById("regMsg");

            const users = getUsers();

            // CHECK PASSWORD LENGTH
            if (password.length < 8) {

                message.textContent =
                    "Password must contain at least 8 characters.";

                return;
            }

            // CHECK PASSWORD MATCH
            if (password !== confirmPassword) {

                message.textContent =
                    "Passwords do not match.";

                return;
            }

            // CHECK EXISTING EMAIL
            const existingUser = users.find(
                user => user.email === email
            );

            if (existingUser) {

                message.textContent =
                    "This email is already registered.";

                return;
            }

            // SAVE USER
            const newUser = {
                name: name,
                email: email,
                password: password
            };

            users.push(newUser);

            localStorage.setItem(
                "cnhs-users",
                JSON.stringify(users)
            );

            // SHOW LOGIN AFTER REGISTRATION
            form.reset();

            document.getElementById("loginEmail").value = email;

            document.getElementById("logMsg").textContent =
                "Registration successful! Please log in.";

            showScreen(loginScreen);
        });

    // =========================
    // LOGIN
    // =========================

    document.getElementById("logForm")
        .addEventListener("submit", (event) => {

            event.preventDefault();

            const form = event.currentTarget;

            const email = form.elements.email.value
                .trim()
                .toLowerCase();

            const password = form.elements.password.value;

            const users = getUsers();

            const message = document.getElementById("logMsg");

            // FIND USER
            const user = users.find(
                item => item.email === email
            );

            // CHECK ACCOUNT
            if (!user || user.password !== password) {

                message.textContent =
                    "Wrong email or password. Please try again.";

                return;
            }

            // SUCCESSFUL LOGIN
            document.getElementById("welcomeText").textContent =
                `Welcome, ${user.name}!`;

            form.reset();

            showScreen(welcomeScreen);
        });

    // =========================
    // CONTINUE TO HOME PAGE
    // =========================

    document.getElementById("continueButton")
        .addEventListener("click", () => {

            closeAuthScreens();

            window.scrollTo(0, 0);
        });

    // =========================
    // POST A NOTICE
    // =========================

    document.getElementById("noticeForm")
        .addEventListener("submit", (event) => {

            event.preventDefault();

            const title =
                document.getElementById("noticeTitle").value.trim();

            const message =
                document.getElementById("noticeMessage").value.trim();

            if (!title || !message) {
                alert("Please enter both title and message.");
                return;
            }

            const noticeContainer =
                document.getElementById("postedNotices");

            const notice = document.createElement("div");

            notice.className = "posted-notice-item";

            const noticeHeading = document.createElement("h3");
            noticeHeading.textContent = title;

            const noticeText = document.createElement("p");
            noticeText.textContent = message;

            notice.appendChild(noticeHeading);
            notice.appendChild(noticeText);

            noticeContainer.prepend(notice);

            event.target.reset();

            alert("Notice posted successfully!");
        });

    // =========================
    // SPLASH SCREEN
    // =========================

    setTimeout(() => {

        splash.classList.add("hide-splash");

        closeAuthScreens();

    }, 2000);

});

