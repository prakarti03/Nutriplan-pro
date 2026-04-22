const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());


app.use(express.static("public"));


mongoose.connect("mongodb://127.0.0.1:27017/dietDB")
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log(err));


const User = mongoose.model("User", {
    username: String,
    email: String,
    password: String
});

const Client = mongoose.model("Client", {
    name: String,
    email: String,
    age: Number,
    phone: String,
    goal: String,
    dietType: String
});


app.post("/signup", async (req, res) => {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ username });

    if (existingUser) {
        return res.send("User already exists");
    }

    await User.create({ username, email, password });

    
    res.redirect("/Signin.html");
});



app.post("/login", async (req, res) => {

    console.log("LOGIN DATA:", req.body); 

    const { username, password } = req.body;

    const user = await User.findOne({ username });

    console.log("USER FROM DB:", user); 

    if(user && user.password === password){
        res.redirect("/dashboard.html");
    } else {
        res.redirect("/Signup.html?msg=invalid");
    }
});


app.post("/submit", async (req, res) => {

    console.log("FORM DATA:", req.body);

    await Client.create(req.body);

    const d = req.body;

    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Submitted Details</title>
        <style>
            body {
                font-family: 'Segoe UI', sans-serif;
                background: linear-gradient(135deg, #e8f5e9, #c8e6c9);
                padding: 40px;
            }

            .container {
                width: 600px;
                margin: auto;
                background: #ffffff;
                padding: 30px;
                border-radius: 20px;
                box-shadow: 0 15px 40px rgba(0,0,0,0.1);
            }

            h2 {
                text-align: center;
                color: #2e7d32;
            }

            .card {
                margin-top: 20px;
                background: #f1f8f4;
                padding: 20px;
                border-radius: 15px;
                border-left: 6px solid #43a047;
            }

            p {
                margin: 8px 0;
                font-size: 15px;
            }

            b {
                color: #2e7d32;
            }

            a {
                display: inline-block;
                margin-top: 20px;
                text-decoration: none;
                background: #43a047;
                color: white;
                padding: 10px 20px;
                border-radius: 25px;
            }

            a:hover {
                background: #2e7d32;
            }
        </style>
    </head>

    <body>

        <div class="container">
            <h2>Dietician Client Registration</h2>

            <div class="card">
                <h3>Submitted Details</h3>

                <p><b>Name:</b> ${d.name}</p>
                <p><b>Email:</b> ${d.email}</p>
                <p><b>Age:</b> ${d.age}</p>
                <p><b>Phone:</b> ${d.phone}</p>
                <p><b>Gender:</b> ${d.gender}</p>
                <p><b>Health Goal:</b> ${d.goal}</p>
                <p><b>Medical Conditions:</b> ${d.medical}</p>
                <p><b>Diet Preference:</b> ${d.dietType}</p>
                <p><b>Height:</b> ${d.height} cm</p>
                <p><b>Weight:</b> ${d.weight} kg</p>
                <p><b>Daily Activity Level:</b> ${d.activity}</p>
                <p><b>Food Allergies:</b> ${d.allergy}</p>
                <p><b>Address:</b> ${d.address}</p>

                <a href="/dashboard.html">← Go Back</a>
            </div>
        </div>


    </body>
    </html>
    `);
});

app.listen(3000, () => {
    console.log("🚀 Server running");
});