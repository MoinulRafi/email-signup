import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.static("public"));
app.use(express.urlencoded({extended: true}));

app.get("/", function(req, res) {
    res.sendFile(path.join(__dirname, "/signup.html"));
});

app.post("/", async function(req, res) {
    const FN = req.body.FN;
    const LN = req.body.LN;
    const EML = req.body.EML;
    const data = {
        members: [
            {
                email_address: EML,
                status: "subscribed",
                merge_fields: {
                    FNAME: FN,
                    LNAME: LN
                }
            }
        ]
    };
    const jsonData = JSON.stringify(data);
    const options = {
        method: "post",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Basic " + Buffer.from("rafi:" + process.env.API_KEY).toString("base64")
        },
        body: jsonData
    };
    const url = "https://us8.api.mailchimp.com/3.0/lists/" + process.env.ID;
    const response = await fetch(url, options);
    const result = await response.json();
    console.log("STATUS:", response.status);
    if (response.status === 200 || response.status === 201) {
        res.sendFile(path.join(__dirname, "/success.html"));
    } else {
        res.sendFile(path.join(__dirname, "/failure.html"));
    };
});

app.post("/fail", function(req, res) {
    res.redirect("/");
});



app.listen(process.env.PORT || 3000, function() {
    console.log("Server running on port 3000!");
});




