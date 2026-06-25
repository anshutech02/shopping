const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const connectToDB = require("./src/db");
const movies = require("./src/movielist");
const cors = require("cors");
const app = express();
const ProductModal = require("./src/models/product.model");



const DetailsModel = require("./src/detailsSchema");
const RegisterSchema = require("./src/RegisterSchema");
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.post("/register",async(req,res)=>{
  const {fullname,email,password}=req.body;
  const user = await RegisterSchema.findOne({email});
  if(user){
    return res.status(400).json({
      message: "User already exists"
    })
  }


  
  const newUser = RegisterSchema({email,fullname,password});
  await newUser.save();
  console.log("register successfull");
  return res.status(201).json({
    message: "User registered successfully",
    user: {
      email: newUser.email, 
      fullname: newUser.fullname,
      password: newUser.password
    }
  })
})

app.post("/login",async(req,res)=>{
  const {email,password}=req.body;
  // Add login logic here
  try {
    if(!email || !password){
      return res.status(400).json({
        message: "Email and password are required"
      })
    }
    const user =await RegisterSchema.findOne({email});
    if(!user){
      console.log("User not found");
      return res.status(404).json({
        message: "User not found",

      })
    }
    if(user?.password !== password){
      return res.status(401).json({
        message: "Invalid password"
      })
    }
    return res.status(200).json({
      message: "Login successful",
      user: {
        email: user.email,
        fullname: user.fullname,
        password: user.password
      }
    });
  }
  catch(error){
    return res.status(500).json({
      messasge: "Login failed",
      error: error.message
    })
  }

})

app.post('/createProduct', async(req,res)=>{
  try {
    const {name,description,price,image} = req.body;
    if(!name || !description || !price || !image){
      return res.status(400).json({
        message: "enter correct details",
        product : null
      })
    }
    const product = await ProductModal.create({
      name,
      description,
      price,
      image
    })

    return res.status(200).json({
      message: "Product created successfully",
      product : product
    })
  } catch (error) {
    return res.status(500).json({
      message: error.message
    })
  }
})

app.get("/allproducts", async(req, res)=>{
  try {
    
  } catch (error) {
    
  }
})


app.get("/anshu", (req, res) => {
  const id = req.params.id;
  res.send(`hello anshu with id ${id}`);
});

app.get("/data", async (req, res) => {
  const myDetails = await DetailsModel.find({});
  return res.json({ details: myDetails });
});

app.get("/anshu/:id", async (req, res) => {
  
  const newUser = await DetailsModel.create({
    name: "anshu",
    email: "anshu@gmail.com",
    password: "anshu123",
  });

  return res.json({
    message: "hello anshu",
    User: {
      name: newUser?.name,
      email: newUser?.email,
      password: newUser?.password,
    },
  });
});

app.get("/user", async (req, res) => {
    const user = await DetailsModel.find({});
    return res.json({
        message: "User found",
        User: user
    });
});


app.get("/anshu/movie", (req, res) => {
  res.json([
    {
      movies: "baaghi",
      thumbnail:
        "https://upload.wikimedia.org/wikipedia/en/2/26/Baaghi_3_Film_Poster.jpg",
      title: "baaghi",
    },
    {
      movies: "offcampus",
      thumbnail:
        "https://upload.wikimedia.org/wikipedia/en/2/26/Baaghi_3_Film_Poster.jpg",
      title: "offcampus",
    },
  ]);
});

app.get("/anshu/movie1", (req, res) => {
  res.json(movies);
});

async function startServer() {
  await connectToDB();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer();
