var contacts = [];
var editIndex = -1;
var photo = "";

if (localStorage.getItem("contacts") != null) {
  contacts = JSON.parse(localStorage.getItem("contacts"));
}

var nameInput = document.getElementById("name");
var phoneInput = document.getElementById("phone");
var emailInput = document.getElementById("email");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var favoriteInput = document.getElementById("favorite");
var emergencyInput = document.getElementById("emergency");
var photoInput = document.getElementById("photo");
var searchInput = document.getElementById("search");

function saveToStorage() {
  try {
    localStorage.setItem("contacts", JSON.stringify(contacts));
    return true;
  } catch (error) {
    contacts = JSON.parse(localStorage.getItem("contacts")) || [];
    showContacts();
    showError("Storage Full", "There is no space left. Try a smaller photo or delete some contacts.");
    return false;
  }
}

function showContacts() {
  var search = searchInput.value.trim().toLowerCase();
  var cards = "";
  var favorites = "";
  var emergency = "";
  var favoritesCount = 0;
  var emergencyCount = 0;

  for (var i = 0; i < contacts.length; i++) {
    var contact = contacts[i];

    if (
      contact.name.toLowerCase().includes(search) ||
      contact.phone.includes(search) ||
      contact.email.toLowerCase().includes(search)
    ) {
      cards += contactCard(contact, i);
    }

    if (contact.favorite) {
      favorites += personRow(contact);
      favoritesCount++;
    }

    if (contact.emergency) {
      emergency += personRow(contact);
      emergencyCount++;
    }
  }

  if (favorites == "") {
    favorites = "<p class='no-one'>No favorites yet</p>";
  }

  if (emergency == "") {
    emergency = "<p class='no-one'>No emergency contacts</p>";
  }

  document.getElementById("contacts").innerHTML = cards;
  document.getElementById("favorites-list").innerHTML = favorites;
  document.getElementById("emergency-list").innerHTML = emergency;

  document.getElementById("total-count").innerHTML = contacts.length;
  document.getElementById("favorites-count").innerHTML = favoritesCount;
  document.getElementById("emergency-count").innerHTML = emergencyCount;

  if (contacts.length == 1) {
    document.getElementById("contacts-count").innerHTML = "1 contact";
  } else {
    document.getElementById("contacts-count").innerHTML = contacts.length + " contacts";
  }

  if (cards == "") {
    document.getElementById("empty").style.display = "block";
  } else {
    document.getElementById("empty").style.display = "none";
  }

  if (contacts.length == 0) {
    document.getElementById("empty-text").innerHTML = 'Click "Add Contact" to get started';
  } else {
    document.getElementById("empty-text").innerHTML = "Try searching for something else";
  }
}

function contactCard(contact, index) {
  var badges = "";
  var details = "";
  var tags = "";
  var mailButton = "";
  var starClass = "";
  var starIcon = "fa-regular fa-star";
  var heartClass = "";
  var heartIcon = "fa-regular fa-heart";

  if (contact.favorite) {
    badges += "<div class='badge star-badge'><i class='fa-solid fa-star'></i></div>";
    starClass = "active";
    starIcon = "fa-solid fa-star";
  }

  if (contact.emergency) {
    badges += "<div class='badge heart-badge'><i class='fa-solid fa-heart-pulse'></i></div>";
    heartClass = "active";
    heartIcon = "fa-solid fa-heart-pulse";
  }

  if (contact.email != "") {
    details += "<div class='info'><i class='fa-solid fa-envelope email-icon'></i><span>" + cleanText(contact.email) + "</span></div>";
    mailButton = "<a class='action mail' title='Email' href='mailto:" + cleanText(contact.email) + "'><i class='fa-solid fa-envelope'></i></a>";
  }

  if (contact.address != "") {
    details += "<div class='info'><i class='fa-solid fa-location-dot address-icon'></i><span>" + cleanText(contact.address) + "</span></div>";
  }

  if (contact.group != "") {
    tags += "<span class='tag " + contact.group + "'>" + contact.group + "</span>";
  }

  if (contact.emergency) {
    tags += "<span class='tag emergency-tag'><i class='fa-solid fa-heart-pulse'></i> Emergency</span>";
  }

  return "<div class='card'>" +
    "<div class='card-body'>" +
      "<div class='card-top'>" +
        "<div class='avatar-box'>" + avatar(contact) + badges + "</div>" +
        "<div class='card-name'>" +
          "<h3>" + cleanText(contact.name) + "</h3>" +
          "<div class='info'><i class='fa-solid fa-phone phone-icon'></i><span>" + contact.phone + "</span></div>" +
        "</div>" +
      "</div>" +
      details +
      "<div class='tags'>" + tags + "</div>" +
    "</div>" +
    "<div class='card-footer'>" +
      "<div>" +
        "<a class='action call' title='Call' href='tel:" + contact.phone + "'><i class='fa-solid fa-phone'></i></a>" +
        mailButton +
      "</div>" +
      "<div>" +
        "<button class='action star " + starClass + "' title='Favorite' onclick='toggleFavorite(" + index + ")'><i class='" + starIcon + "'></i></button>" +
        "<button class='action heart " + heartClass + "' title='Emergency' onclick='toggleEmergency(" + index + ")'><i class='" + heartIcon + "'></i></button>" +
        "<button class='action edit' title='Edit' onclick='openEditModal(" + index + ")'><i class='fa-solid fa-pen'></i></button>" +
        "<button class='action delete' title='Delete' onclick='deleteContact(" + index + ")'><i class='fa-solid fa-trash'></i></button>" +
      "</div>" +
    "</div>" +
  "</div>";
}

function personRow(contact) {
  return "<div class='person'>" +
    avatar(contact) +
    "<div class='person-name'>" +
      "<h4>" + cleanText(contact.name) + "</h4>" +
      "<p>" + contact.phone + "</p>" +
    "</div>" +
    "<a class='action' title='Call' href='tel:" + contact.phone + "'><i class='fa-solid fa-phone'></i></a>" +
  "</div>";
}

function avatar(contact) {
  if (contact.photo != "") {
    return "<img class='avatar' src='" + contact.photo + "' alt='photo'>";
  }

  var colors = [
    "rgb(142, 81, 255), rgb(152, 16, 250)",
    "rgb(43, 127, 255), rgb(21, 93, 252)",
    "rgb(0, 188, 125), rgb(0, 150, 137)",
    "rgb(254, 154, 0), rgb(245, 74, 0)",
    "rgb(246, 51, 154), rgb(236, 0, 63)"
  ];
  var color = colors[contact.name.charCodeAt(0) % colors.length];

  return "<div class='avatar' style='background: linear-gradient(to bottom right, " + color + ")'>" + firstLetters(contact.name) + "</div>";
}

function firstLetters(name) {
  var words = name.split(" ");
  var letters = words[0][0];

  if (words.length > 1) {
    letters += words[words.length - 1][0];
  }

  return letters.toUpperCase();
}

function cleanText(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("'", "&#39;")
    .replaceAll('"', "&quot;");
}

function openModal() {
  document.getElementById("modal").style.display = "flex";
  document.getElementById("modal-box").scrollTop = 0;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
  document.body.style.overflow = "auto";
}

function closeOutside(event) {
  if (event.target.id == "modal") {
    closeModal();
  }
}

function clearForm() {
  document.getElementById("form").reset();
  document.getElementById("photo-preview").innerHTML = "<i class='fa-solid fa-user'></i>";
  photo = "";
  hideError("name");
  hideError("phone");
  hideError("email");
}

function openAddModal() {
  clearForm();
  editIndex = -1;
  document.getElementById("modal-title").innerHTML = "Add New Contact";
  openModal();
}

function openEditModal(index) {
  var contact = contacts[index];

  clearForm();
  editIndex = index;
  document.getElementById("modal-title").innerHTML = "Edit Contact";

  nameInput.value = contact.name;
  phoneInput.value = contact.phone;
  emailInput.value = contact.email;
  addressInput.value = contact.address;
  groupInput.value = contact.group;
  notesInput.value = contact.notes;
  favoriteInput.checked = contact.favorite;
  emergencyInput.checked = contact.emergency;
  photo = contact.photo;

  if (photo != "") {
    showPhoto();
  } else {
    document.getElementById("photo-preview").innerHTML = firstLetters(contact.name);
  }

  openModal();
}

function choosePhoto() {
  var file = photoInput.files[0];

  if (file == undefined) {
    return;
  }

  if (!file.type.startsWith("image/")) {
    photoInput.value = "";
    showError("Invalid Photo", "Please choose an image file");
    return;
  }

  if (file.size > 1000000) {
    photoInput.value = "";
    showError("Photo Too Big", "Please choose a photo smaller than 1MB");
    return;
  }

  var reader = new FileReader();
  reader.onload = function () {
    photo = reader.result;
    showPhoto();
  };
  reader.readAsDataURL(file);
}

function showPhoto() {
  document.getElementById("photo-preview").innerHTML = "<img src='" + photo + "' alt='photo'>";
}

function checkName() {
  var regex = /^[a-zA-Z\u0621-\u064A ]{2,50}$/;
  return checkInput("name", regex.test(nameInput.value.trim()));
}

function checkPhone() {
  var regex = /^(\+2)?01[0125][0-9]{8}$/;
  return checkInput("phone", regex.test(phoneInput.value.trim()));
}

function checkEmail() {
  var regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  var email = emailInput.value.trim();
  return checkInput("email", email == "" || regex.test(email));
}

function checkInput(id, isValid) {
  if (isValid) {
    hideError(id);
  } else {
    document.getElementById(id).classList.add("wrong");
    document.getElementById(id + "-error").style.display = "block";
  }

  return isValid;
}

function hideError(id) {
  document.getElementById(id).classList.remove("wrong");
  document.getElementById(id + "-error").style.display = "none";
}

function findSamePhone(phone) {
  for (var i = 0; i < contacts.length; i++) {
    if (i != editIndex && contacts[i].phone.slice(-11) == phone.slice(-11)) {
      return contacts[i].name;
    }
  }

  return "";
}

function saveContact(event) {
  event.preventDefault();

  var nameOk = checkName();
  var phoneOk = checkPhone();
  var emailOk = checkEmail();

  if (nameInput.value.trim() == "") {
    showError("Missing Name", "Please enter a name for the contact!");
    return;
  }

  if (!nameOk) {
    showError("Invalid Name", "Name should contain only letters and spaces (2-50 characters)");
    return;
  }

  if (phoneInput.value.trim() == "") {
    showError("Missing Phone", "Please enter a phone number!");
    return;
  }

  if (!phoneOk) {
    showError("Invalid Phone", "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)");
    return;
  }

  if (!emailOk) {
    showError("Invalid Email", "Please enter a valid email address");
    return;
  }

  var samePhone = findSamePhone(phoneInput.value.trim());

  if (samePhone != "") {
    showError("Duplicate Phone Number", "A contact with this phone number already exists: " + samePhone);
    return;
  }

  var contact = {
    name: nameInput.value.trim(),
    phone: phoneInput.value.trim(),
    email: emailInput.value.trim(),
    address: addressInput.value.trim(),
    group: groupInput.value,
    notes: notesInput.value.trim(),
    favorite: favoriteInput.checked,
    emergency: emergencyInput.checked,
    photo: photo
  };

  var isNew = editIndex == -1;

  if (isNew) {
    contacts.push(contact);
  } else {
    contacts[editIndex] = contact;
  }

  if (!saveToStorage()) {
    return;
  }

  if (isNew) {
    searchInput.value = "";
  }

  closeModal();
  showContacts();

  if (isNew) {
    showSuccess("Added!", "Contact has been added successfully.");
  } else {
    showSuccess("Updated!", "Contact has been updated successfully.");
  }
}

function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete " + contacts[index].name + "? This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "rgb(220, 38, 38)",
    cancelButtonColor: "rgb(107, 114, 128)",
    confirmButtonText: "Yes, delete it!"
  }).then(function (result) {
    if (result.isConfirmed) {
      contacts.splice(index, 1);
      saveToStorage();
      showContacts();
      showSuccess("Deleted!", "Contact has been deleted.");
    }
  });
}

function toggleFavorite(index) {
  contacts[index].favorite = !contacts[index].favorite;
  saveToStorage();
  showContacts();
}

function toggleEmergency(index) {
  contacts[index].emergency = !contacts[index].emergency;
  saveToStorage();
  showContacts();
}

function showSuccess(title, text) {
  Swal.fire({
    title: title,
    text: text,
    icon: "success",
    timer: 1500,
    showConfirmButton: false
  });
}

function showError(title, text) {
  Swal.fire({
    title: title,
    text: text,
    icon: "error"
  });
}

showContacts();
