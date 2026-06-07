import express from "express"
import serverless from "serverless-http"

const app = express()

app.get("/", (req, res)=> {
    res.send("serverdan salom!");
});

app.get("/about", (req, res)=> {
    res.json({
        name: "Solihabibi",
        surname: "Mahsudova",
        age: 13,
    });
});

export const handler = serverless(app);