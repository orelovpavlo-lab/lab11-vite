const username = document.querySelector("#username");
const nameInput = document.querySelector("#nameInput");
const nameError = document.querySelector("#nameError");
const likes = document.querySelector("#likes");
const bio = document.querySelector("#bio");
const hobbies = document.querySelector("#hobbies");
const profilePhoto = document.querySelector("#profilePhoto");
const hint = document.querySelector("#hint");
let count = 0;
let secondPhoto = false;

document.querySelector("#changeNameBtn").addEventListener("click", () => {
    username.textContent = "Мария";
    nameInput.value = "Мария";
    nameError.classList.add("hidden");
});

nameInput.addEventListener("input", () => {
    const newName = nameInput.value.trim();
    if (newName === "") {
        nameError.classList.remove("hidden");
    } else {
        username.textContent = newName;
        nameError.classList.add("hidden");
    }
});

document.querySelector("#likeBtn").addEventListener("click", () => {
    count++;
    likes.textContent = count;
});

document.querySelector("#ClearLike").addEventListener("click", () => {
    count = 0;
    likes.textContent = count;
});

document.querySelector("#resetNameBtn").addEventListener("click", () => {
    username.textContent = "Алексей";
    nameInput.value = "Алексей";
    nameError.classList.add("hidden");
});

document.querySelector("#toggleBioBtn").addEventListener("click", () => {
    bio.classList.toggle("hidden");
});

document.querySelector("#toggleHobbiesBtn").addEventListener("click", () => {
    hobbies.classList.toggle("hidden");
});

document.querySelector("#themeBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

document.querySelector("#changePhotoBtn").addEventListener("click", () => {
    secondPhoto = !secondPhoto;
    profilePhoto.setAttribute("src", secondPhoto ? "photo1.png" : "avatar2.png");
});

document.querySelectorAll("button").forEach((button) => {
    button.addEventListener("mouseover", () => {
        hint.textContent = button.getAttribute("data-hint");
        hint.classList.remove("hidden");
    });
    button.addEventListener("mouseout", () => {
        hint.classList.add("hidden");
    });
});

