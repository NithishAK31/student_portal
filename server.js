// server.js
// FINAL Polished Node.js Core Modules Project (No Express)

const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const filePath = path.join(__dirname, "students.txt");

// Create file if not exists
if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "");
}

const server = http.createServer((req, res) => {

    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    // HOME PAGE
    if (pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
    <html>
    <head>
    <style>
    body{
        font-family:Arial;
        background:#f4f6f8;
        text-align:center;
        margin-top:50px;
    }
    .box{
        width:400px;
        margin:auto;
        background:white;
        padding:20px;
        border-radius:10px;
        box-shadow:0 0 10px rgba(0,0,0,0.1);
    }
    a{
        display:block;
        margin:10px;
        padding:10px;
        background:#007bff;
        color:white;
        text-decoration:none;
        border-radius:5px;
    }
    </style>
    </head>
    <body>
        <div class="box">
            <h1>Student Portal</h1>
            <a href="/students">View Students</a>
            <a href="/about">About</a>
        </div>
    </body>
    </html>
    `);
}

    // VIEW STUDENTS
    else if (pathname === "/students") {
        fs.readFile(filePath, "utf8", (err, data) => {
            let students = data.split("\n").filter(name => name.trim() !== "");

            let list = students.map(name => `<li>${name}</li>`).join("");

            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(`
                <h1>Student List</h1>
                <ul>${list}</ul>
                <a href="/">Back</a>
            `);
        });
    }

    // ADD STUDENT
    else if (pathname === "/add") {
        const name = parsedUrl.query.name;

        if (!name) {
            res.end("Enter name in URL");
            return;
        }

        fs.readFile(filePath, "utf8", (err, data) => {
            let students = data.split("\n");

            if (students.includes(name)) {
                res.end("Student already exists!");
            } else {
                fs.appendFile(filePath, name + "\n", () => {
                    res.end(name + " added successfully!");
                });
            }
        });
    }

    // DELETE STUDENT
    else if (pathname === "/delete") {
        const name = parsedUrl.query.name;

        fs.readFile(filePath, "utf8", (err, data) => {
            let students = data.split("\n").filter(n => n.trim() !== "");
            students = students.filter(n => n !== name);

            fs.writeFile(filePath, students.join("\n") + "\n", () => {
                res.end(name + " deleted successfully!");
            });
        });
    }

    // ABOUT PAGE
    else if (pathname === "/about") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h2>About Project</h2>
            <p>This Student Portal is built using only Node.js core modules.</p>
            <a href="/">Back</a>
        `);
    }

    // 404 PAGE
    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 Page Not Found</h1>");
    }

});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});