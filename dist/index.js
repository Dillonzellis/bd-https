import express from "express";
const app = express();
const port = 8080;
const handlerReadiness = (_req, res) => {
    res.set("Content-Type", "text/plain; charset=utf-8");
    res.send("OK");
};
// app.use(express.static("."));
app.use("/app", express.static("./src/app"));
app.get("/healthz", handlerReadiness);
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
