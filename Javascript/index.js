

const contactsDiv = document.querySelector(".Contacts");
const addBtn = document.querySelector(".Addbtn");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");

async function getContacts() {
    try {
        const res = await fetch("https://69576ba0f7ea690182d1fe00.mockapi.io/api/v1/Contacts");
        const data = await res.json();
        renderContacts(data);
    } catch (error) {
        alert("Failed to load contacts");
    }
}


function renderContacts(contacts) {
    contactsDiv.innerHTML = "";

    contacts.forEach(contact => {
        const div = document.createElement("div");
        div.className = "Contact";

        div.innerHTML = `
            <div class="info">
                <h3>${contact.name}</h3>
                <p><span>+91 </span>${contact.phone}</p>
            </div>
            <div class="actions">
                <button class="delete" onclick="deleteContact('${contact.id}')">Delete</button>
            </div>
        `;

        contactsDiv.appendChild(div);
    });
}

// Add contact
addBtn.addEventListener("click", async () => {
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    if (!name || !phone) {
        alert("Please enter name and phone number");
        return;
    }

    try {
        await fetch("https://69576ba0f7ea690182d1fe00.mockapi.io/api/v1/Contacts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, phone })
        });

        nameInput.value = "";
        phoneInput.value = "";
        getContacts();
    } catch (error) {
        alert("Failed to add contact");
    }
});

// Delete contact
async function deleteContact(id) {
    if (!confirm("Delete this contact?")) return;

    try {
        await fetch(`${"https://69576ba0f7ea690182d1fe00.mockapi.io/api/v1/Contacts"}/${id}`, {
            method: "DELETE"
        });
        getContacts();
    } catch (error) {
        alert("Failed to delete contact");
    }
}


getContacts();
