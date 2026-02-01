// Firebase configuration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firestore Database
const db = firebase.firestore();

// Form submit
document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const id = document.getElementById("id").value;
    const dept = document.getElementById("dept").value;
    const cgpa = document.getElementById("cgpa").value;

    db.collection("students").add({
        name: name,
        studentId: id,
        department: dept,
        cgpa: cgpa
    })
    .then(() => {
        alert("Student added successfully!");
        document.getElementById("studentForm").reset();
    })
    .catch(error => {
        console.error("Error adding document: ", error);
    });
});

// Read data from cloud
db.collection("students").onSnapshot(snapshot => {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    snapshot.forEach(doc => {
        const data = doc.data();
        table.innerHTML += `
            <tr>
                <td>${data.name}</td>
                <td>${data.studentId}</td>
                <td>${data.department}</td>
                <td>${data.cgpa}</td>
            </tr>
        `;
    });
});

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Form submit
document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const id = document.getElementById("id").value;
    const dept = document.getElementById("dept").value;
    const cgpa = document.getElementById("cgpa").value;

    // Firestore এ save করা
    db.collection("students").add({
        name: name,
        studentId: id,
        department: dept,
        cgpa: cgpa
    })
    .then(() => {
        alert("Student added successfully!");
        document.getElementById("studentForm").reset();
    })
    .catch(error => {
        console.error("Error adding document: ", error);
    });
});

// Real-time listener
db.collection("students").onSnapshot(snapshot => {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    if (snapshot.empty) {
        table.innerHTML = `<tr class="empty-row">
                               <td colspan="4">No student records found</td>
                           </tr>`;
    }

    snapshot.forEach(doc => {
        const data = doc.data();
        table.innerHTML += `
            <tr>
                <td>${data.name}</td>
                <td>${data.studentId}</td>
                <td>${data.department}</td>
                <td>${data.cgpa}</td>
            </tr>
        `;
    });
});
