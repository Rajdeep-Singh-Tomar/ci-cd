import express from "express";

const app = express();
const prisma = new PrismaClient();
app.get("/",async (req, res) => {
    const users = await prisma.user.findMany();
    res.json({
        message:"get endpoint",
        users
    })
});

app.post("/",async (req, res) => {

    await prisma.user.create({
        data:{
            email:Math.random().toString(36).substring(2, 15) + "@example.com",
            password:Math.random().toString(36).substring(2, 15)
        }
    });
    res.json({
        message:"post endpoint"
    })
});


app.listen(3000,() => {
    console.log("server is running on port 3000");
});