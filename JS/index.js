var fullName = document.getElementById("fullName");
var number = document.getElementById("number");
var email = document.getElementById("email");
var address = document.getElementById("address");
var group = document.getElementById("group");
var notes = document.getElementById("notes");
var fav = document.getElementById("fav");
var emergency = document.getElementById("emergency");
var total = document.getElementById("total");
var search = document.getElementById("search");


var contactList;
if (localStorage.getItem("contacts") == null) {
  contactList = [];
} else {
  contactList = JSON.parse(localStorage.getItem("contacts"));
  display();
}

var gerContact = document.getElementById("gerContact");
function getContact() {
  gerContact.classList.remove("d-none");
}
function closeContact() {
  console.log("colse");
  gerContact.classList.add("d-none");
}
function addContact() {
  var notdoblicated = true;
  var db;
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].number == number.value) {
      notdoblicated = false;
      db = i;
      break;
    }
  }
  if (
    fullName.classList.contains("valid") &&
    number.classList.contains("valid") &&
    notdoblicated
  ) {
    var statusTypes = [];

    if (fav.checked) {
      statusTypes.push("Favorite");
    }

    if (emergency.checked) {
      statusTypes.push("Emergency");
    }

    var contact = {
      fullName: fullName.value,
      number: number.value,
      email: email.value,
      address: address.value,
      group: group.value,
      notes: notes.value,
      type: statusTypes,
    };

    contactList.push(contact);
    localStorage.setItem("contacts", JSON.stringify(contactList));

    display();

    gerContact.classList.add("d-none");
    Swal.fire({
      position: "center",
      icon: "success",
      html: "<h4> Added</h4><p>Conected has been added successfully</p>",
      showConfirmButton: false,
      timer: 1500,
    });
    clear();
  } else {
    if (fullName.value.trim() === "") {
      Swal.fire({
        icon: "error",
        title: "Missing Name",
        text: "Please enter a name for the contact!",
      });
    } else if (fullName.value.trim().length < 2) {
      Swal.fire({
        icon: "error",
        title: "Invalid Name",
        text: "Name should contain only letters and spaces (2-50 characters)",
      });
    } else if (!notdoblicated) {
      Swal.fire({
        icon: "error",
        title: "Duplicate Phone Number",
        text: `A contact with this phone number already exists: ${contactList[db].fullName}`,
      });
    } else if (number.value === "") {
      Swal.fire({
        icon: "error",
        title: "Missing Phone",
        text: "Please enter a phone number!",
      });
    } else if (number.value !== "") {
      Swal.fire({
        icon: "error",
        title: "Invalid Phone",
        text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
      });
    }
  }
}

function display() {
  var cartona = "";
  document.getElementById("favNum").innerHTML = "";
  document.getElementById("emerNum").innerHTML = "";
  var favConter = 0;
  var emerConter = 0;
  document.getElementById("nofav").classList.remove("d-none");
  document.getElementById("noemer").classList.remove("d-none");
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].type.includes("Favorite")) {
      favConter++;
      document.getElementById("nofav").classList.add("d-none");
      document.getElementById(
        "favNum"
      ).innerHTML += `<div class="number fv d-flex justify-content-between rounded-3 mb-2">
                    <div class="d-flex gap-2 align-items-center" >
                        <div class="ch d-flex justify-content-center  align-items-center text-white rounded-3">${contactList[i].fullName[0]}</div>
                        <div>
                            <h4 class="m-0 fa-sm lh-sm">${contactList[i].fullName}</h4>
                            <p class="m-0 fs-ss text-secondary">01026171627</p>
                        </div>
                    </div>

                    <a href="tel:${contactList[i].number}">

                    <div class="green call d-flex justify-content-center align-items-center rounded-3 pp">
                        <i class="fas fa-phone"></i>
                    </div></a>

                </div>`;
    }

    if (contactList[i].type.includes("Emergency")) {
      emerConter++;
      document.getElementById("noemer").classList.add("d-none");
      document.getElementById(
        "emerNum"
      ).innerHTML += `<div class="number gn d-flex justify-content-between rounded-3 mb-2">
                    <div class="d-flex gap-2 align-items-center" >
                        <div class="ch d-flex justify-content-center  align-items-center text-white rounded-3">${contactList[i].fullName[0]}</div>
                        <div>
                            <h4 class="m-0 fa-sm lh-sm">${contactList[i].fullName}</h4>
                            <p class="m-0 fs-ss text-secondary">01026171627</p>
                        </div>
                    </div>
                <a href="tel:${contactList[i].number}">
                    <div class="red mr d-flex justify-content-center align-items-center rounded-3 pp">
                        <i class="fas fa-phone"></i>
                    </div></a>

                </div>`;
    }

    cartona += `<div class="col-6 custom-col-12">
                    <div class="info bg-white  rounded-4">
                <div class="per">
                    <div class="d-flex align-items-center gap-3 ">



                         <div class="position-relative ">
                         <div class=" d-flex justify-content-center align-items-center char text-white fw-bold">${contactList[i].fullName[0]}

                          
                        </div>

                            ${contactList[i].type.includes("Favorite") ?
                            ` <div class="position-absolute star rounded-circle   d-flex align-items-center justify-content-center "><i class="fas fa-star"></i></div>` :''
                            }


                            ${contactList[i].type.includes("Emergency") ?
                            `<div class="position-absolute  rounded-circle hh  d-flex align-items-center justify-content-center "><i class="fas fa-heart-pulse"></i></div>` :''
                            }

                       





                        
                   </div>




                    <div class="pt-1">
                        <h3 class="m-0 fs-6  ">${contactList[i].fullName}</h3>
                        <div class="d-flex align-items-center gap-1 mt-1">
                            <div class="ph d-flex justify-content-center align-items-center rounded-3"> <i class="fas fa-phone "></i></div>
                            <span class="fa-sm lh-lg text-secondary">${
                              contactList[i].number
                            }</span>
                        </div>
                    </div>
                    </div>
                    <div class="mt-3">



                            ${
                              contactList[i].email
                                ? `<div class="d-flex align-items-center gap-1 mb-2">
                            <div class="d-flex align-items-center justify-content-center rounded-3 ph purple"><i class="fas fa-envelope"></i></div>
                            <span class="fa-sm lh-lg text-secondary">${contactList[i].email}</span>
                        </div>`
                                : ""
                            }

                        





                            ${
                              contactList[i].address
                                ? ` <div class="d-flex align-items-center gap-1">
                            <div class="d-flex align-items-center justify-content-center rounded-3 ph green"><i class="fas fa-location-dot"></i></div>
                            <span class="fa-sm lh-lg text-secondary">${contactList[i].address}</span>
                        </div>`
                                : ""
                            }
                    </div>





                    <div class="spans">
                                ${
                                  contactList[i].group
                                    ? `<span class="py-1 px-2 purple fs-ss fw-medium">${contactList[i].group}</span>`
                                    : ""
                                }


                        


                                ${
                                  contactList[i].type.includes("Emergency")
                                    ? ` <span class="py-1 px-2 red fs-ss fw-medium fw-medium " > <i class="fas fa-heart-pulse"></i> Emergency</span>`
                                    : ""
                                }


                       
                    </div>





                    
                </div>
                <div class="d-flex justify-content-between icons rounded-bottom-4">
                    <div class="d-flex gap-2 ">

                     <a href="tel:${contactList[i].number}"> <button class="border-0 green rounded-3 con ">
                       <i class="fas fa-phone"></i></button></a>
                       



${
  contactList[i].email
    ? `   <a href="mailto:">  <button class="border-0 purple rounded-3 con ">
    <i class="fas fa-envelope"></i></button></a>
    
  `
    : ""
}

                       


                    </div>

                    <div class="d-flex gap-2">

                             ${contactList[i].type.includes("Favorite") ? ` <button  onclick="togglefav(${i})" class=" yallow border-0 con favbtn rounded-3"><i class="fa-solid fa-star "></i></button>`: ` <button  onclick="togglefav(${i})" class="border-0 con favbtn rounded-3"><i class="fa-regular fa-star text-secondary"></i></button>`}


                       



                            ${ contactList[i].type.includes("Emergency")?`<button onclick="toggleEmr(${i})" class=" red  border-0 con embtn rounded-3">
                        <i class="fas fa-heart-pulse text-danger"></i>` : `<button onclick="toggleEmr(${i})" class="border-0 con embtn rounded-3">
                        <i class="fa-regular fa-heart text-secondary"></i>` }



                    






                        </button>
                        <button onclick="edit(${i})" class="border-0 con rounded-3 upbtn"><i class="fas fa-pen text-secondary "></i></button>
                        <button  onclick="Delete(${i})" class="border-0 con rounded-3 delbtn"><i class="fas fa-trash text-secondary"></i></button>
                    </div>
                </div>
                
            </div>
                </div>`;
  }

  if (cartona == "") {
    var noPerson = document.getElementById("noperson");
    noPerson.classList.remove("d-none");
  } else {
    var noPerson = document.getElementById("noperson");
    noPerson.classList.add("d-none");
  }

  document.getElementById("myrow").innerHTML = cartona;
  total.innerHTML = contactList.length;
  document.getElementById(
    "all"
  ).innerHTML = `  Manage and organize your ${contactList.length} contacts`;
  document.getElementById("FAVOURITES").innerHTML = favConter;
  document.getElementById("emer").innerHTML = emerConter;
}

function Delete(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      localStorage.setItem("contacts", JSON.stringify(contactList));

      display();

      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
}

function searchontact() {
  var word = search.value;
  var cartona = "";
  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].fullName.toLowerCase().includes(word.toLowerCase()) ||
      contactList[i].email.toLowerCase().includes(word.toLowerCase()) ||
      contactList[i].number.toLowerCase().includes(word.toLowerCase())
    ) {
      cartona += `<div class="col-6">
                    <div class="info bg-white  rounded-4">
                <div class="per">
                    <div class="d-flex align-items-center gap-3 ">
                        <div class="d-flex justify-content-center align-items-center char text-white fw-bold">${contactList[i].fullName[0]}</div>
                    <div class="pt-1">
                        <h3 class="m-0 fs-6  ">${contactList[i].fullName}</h3>
                        <div class="d-flex align-items-center gap-1 mt-1">
                            <div class="ph d-flex justify-content-center align-items-center rounded-3"> <i class="fas fa-phone "></i></div>
                            <span class="fa-sm lh-lg text-secondary">${contactList[i].number}</span>
                        </div>
                    </div>
                    </div>
                    <div class="mt-3">
                        <div class="d-flex align-items-center gap-1 mb-2">
                            <div class="d-flex align-items-center justify-content-center rounded-3 ph purple"><i class="fas fa-envelope"></i></div>
                            <span class="fa-sm lh-lg text-secondary">${contactList[i].email}</span>
                        </div>
                         <div class="d-flex align-items-center gap-1">
                            <div class="d-flex align-items-center justify-content-center rounded-3 ph green"><i class="fas fa-location-dot"></i></div>
                            <span class="fa-sm lh-lg text-secondary">${contactList[i].address}</span>
                        </div>
                    </div>
                    <div class="spans">
                        <span class="py-1 px-2 purple fs-ss fw-medium">${contactList[i].group}</span>
                        <span class="py-1 px-2 red fs-ss fw-medium fw-medium " > <i class="fas fa-heart-pulse"></i>  ${contactList[i].emergency}</span>
                    </div>
                    
                </div>
                <div class="d-flex justify-content-between icons rounded-bottom-4">
                    <div class="d-flex gap-2 ">
                        <button class="border-0 green rounded-3 con "><i class="fas fa-phone"></i></button>
                        <button class="border-0 purple rounded-3 con "><i class="fas fa-envelope"></i></button>
                    </div>

                    <div class="d-flex gap-2">
                        <button class="border-0 con rounded-3"><i class="fa-regular fa-star text-secondary"></i></button>
                        <button class="border-0 con rounded-3"><i class="fa-regular fa-heart text-secondary"></i></button>
                        <button class="border-0 con rounded-3"><i class="fas fa-pen text-secondary "></i></button>
                        <button  onclick="Delete(${i})" class="border-0 con rounded-3"><i class="fas fa-trash text-secondary"></i></button>
                    </div>
                </div>
                
            </div>
                </div>`;
    }
  }
  if (cartona == "") {
    var noPerson = document.getElementById("noperson");
    noPerson.classList.remove("d-none");
  } else {
    var noPerson = document.getElementById("noperson");
    noPerson.classList.add("d-none");
  }

  document.getElementById("myrow").innerHTML = cartona;
}

function clear() {
  fullName.value = "";
  number.value = "";
  email.value = "";
  address.value = "";
  group.value = "";
  notes.value = "";
}
var myindex;
function edit(index) {
  myindex = index;
  document.getElementById("mtbtn").onclick = update;
  gerContact.classList.remove("d-none");
  fullName.value = contactList[index].fullName;
  number.value = contactList[index].number;
  email.value = contactList[index].email;
  address.value = contactList[index].address;
  group.value = contactList[index].group;
  notes.value = contactList[index].notes;
  if (contactList[index].type.includes("Favorite")) {
    fav.checked = true;
  }
  if (contactList[index].type.includes("Emergency")) {
    emergency.checked = true;
  }

  fullName.classList.add("valid");
  number.classList.add("valid");
}

function update() {
  var notdoblicated = true;
  var db;
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].number == number.value) {
      if (i !== myindex) {
        notdoblicated = false;
        db = i;
        break;
      }
    }
  }

  if (
    fullName.classList.contains("valid") &&
    number.classList.contains("valid") &&
    notdoblicated
  ) {
    contactList[myindex].fullName = fullName.value;
    contactList[myindex].number = number.value;
    contactList[myindex].email = email.value;
    contactList[myindex].address = address.value;
    contactList[myindex].group = group.value;
    contactList[myindex].notes = notes.value;
    contactList[myindex].type = [];
    if (fav.checked) {
      contactList[myindex].type.push("Favorite");
    }

    if (emergency.checked) {
      contactList[myindex].type.push("Emergency");
    }
    localStorage.setItem("contacts", JSON.stringify(contactList));
    gerContact.classList.add("d-none");
    display();
    document.getElementById("mtbtn").onclick = addContact;
    Swal.fire({
      position: "center",
      icon: "success",
      html: "<h4> updated</h4><p>Conected has been updated successfully</p>",
      showConfirmButton: false,
      timer: 1500,
    });
  } else {
    if (fullName.value.trim() === "") {
      Swal.fire({
        icon: "error",
        title: "Missing Name",
        text: "Please enter a name for the contact!",
      });
    } else if (fullName.value.trim().length < 2) {
      Swal.fire({
        icon: "error",
        title: "Invalid Name",
        text: "Name should contain only letters and spaces (2-50 characters)",
      });
    } else if (!notdoblicated) {
      Swal.fire({
        icon: "error",
        title: "Duplicate Phone Number",
        text: `A contact with this phone number already exists: ${contactList[db].fullName}`,
      });
    } else if (number.value === "") {
      Swal.fire({
        icon: "error",
        title: "Missing Phone",
        text: "Please enter a phone number!",
      });
    } else if (number.value !== "") {
      Swal.fire({
        icon: "error",
        title: "Invalid Phone",
        text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
      });
    }
  }
  clear();
}

function validateInp(inp) {
  var regex = {
    fullName: /^[a-zA-Z ]{2,50}$/,
    number: /^(\+20|0|20)(10|11|12|15)[0-9]{8}$/,
  };
  if (regex[inp.id].test(inp.value)) {
    inp.nextElementSibling.classList.add("d-none");
    inp.classList.add("valid");
    inp.classList.remove("invalid");
  } else {
    inp.nextElementSibling.classList.remove("d-none");
    inp.classList.add("invalid");
    inp.classList.remove("valid");
  }
}

function togglefav(index) {
  var types = contactList[index].type;
  var x = types.indexOf("Favorite");
  if (x == -1) {
    contactList[index].type.push("Favorite");
  } else {
    contactList[index].type.splice(x, 1);
  }

  localStorage.setItem("contacts", JSON.stringify(contactList));

  display();
}
function toggleEmr(index) {
  var types = contactList[index].type;
  var x = types.indexOf("Emergency");
  if (x == -1) {
    contactList[index].type.push("Emergency");
  } else {
    contactList[index].type.splice(x, 1);
  }

  localStorage.setItem("contacts", JSON.stringify(contactList));

  display();
}
