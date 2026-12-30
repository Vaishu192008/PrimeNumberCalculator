const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/primes", (req, res) => {

    const start = Number(req.body.start);
    const end = Number(req.body.end);

    if (
        !Number.isInteger(start) ||
        !Number.isInteger(end) ||
        start > end
    ) {
        return res.status(400).json({
            message: "Enter valid integers. Start must be less than or equal to end."
        });
    }

    let primes = [];

    for (let i = Math.max(2, start); i <= end; i++) {

        let isPrime = true;

        for (let j = 2; j <= Math.sqrt(i); j++) {

            if (i % j === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            primes.push(i);
        }
    }

    res.json({
        start: start,
        end: end,
        primeNumbers: primes,
        count: primes.length
    });

});
app.get("/", (req, res) => {
    res.send("Prime Number Calculator API is running!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});