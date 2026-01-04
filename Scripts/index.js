const editProfileButton = document.querySelector(".profile__edit-button");
const editProfileModal = document.querySelector("#edit-profile-modal");
const EditProfileCloseButton = editProfileModal.querySelector(".modal__close-button")
const newPostbutton = document.querySelector(".profile__add-button");
const newPostmodal = document.querySelector("#new-post-modal");
const newPostCloseButton = newPostmodal.querySelector(".modal__close-button");

editProfileButton.addEventListener("click",function(){
    editProfileModal.classList.add("modal_is-opened")});

    EditProfileCloseButton.addEventListener("click", function(){
        editProfileModal.classList.remove("modal_is-opened")
    });
    newPostbutton.addEventListener("click", function(){
        newPostmodal.classList.add("modal_is-opened")
    });

    newPostCloseButton.addEventListener("click", function(){
        newPostmodal.classList.remove("modal_is-opened")
    })