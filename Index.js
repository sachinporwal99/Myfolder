import express from 'express';
import path from "path";
import fs from 'fs';
const app = express(); // express ek function hai jise hum call karte hain aur ye hume ek app deta hai jise hum use kar sakte hain
app.use(express.json()); // ye middleware hai jo json data ko parse karta hai
app.use(express.urlencoded({ extended: true })); // ye middleware hai jo urlencoded data ko parse karta hai
app.set('view engine', 'ejs'); // ye view engine set karta hai
// app.get("/", function(req, res) {
//     res.send("hello wssdorld");
// });
const __dirname = path.resolve(); // current directory ka path deta hai
app.use(express.static(path.join(__dirname, "public"))); // ye static files ko serve karta hai
app.get("/", function(req, res) {
        fs.readdir(`./Files`, function(err, files){
    if (err) {
      return next(err); // ✅ pass errors to Express error handler
    }
            res.render("index", {files:files}); 

    })
    // res.render("index"); // ye index.ejs file ko render karta hai
});
app.get("/file/:filename", function(req, res) {
        fs.readFile(`./Files/${req.params.filename}`, "utf-8", function(err, filedata){
           console.log(filedata);

    })
    // res.render("index"); // ye index.ejs file ko render karta hai
});

app.get("/about/:username", function(req, res) {
    // res.params.harsh;
    // res.send(req.params.username); // ye url se parameter leta hai
    res.send(`about, ${ req.params.username }`); // ye url se parameter leta hai aur usse about.ejs me bhejta hai
});
app.get("/about/:name/:age", function(req, res) {
    res.send(`about, ${ req.params.name } of age ${ req.params.age }`); // ye url se parameter leta hai aur usse about.ejs me bhejta hai
});

app.listen(3000);