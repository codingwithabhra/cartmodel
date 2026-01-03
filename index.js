const express = require("express");
const app = express();

app.use(express.json());

const cors = require("cors");
const corsOption = {
    origin: "*",
    credentials: true,
    optionSuccessStatus: 200,
};

app.use(cors(corsOption));

const Cartdata = require("./model/cart.model");
const { initialisedatabase } = require("./db/db.connect");
initialisedatabase();


//creating new cart data
async function createCartData(newData){
    try {
        const createCartData = await Cartdata(newData); 
        const savedata = createCartData.save();
        return savedata;
    } catch (error) {
        throw error;
    }
}

app.get("/", (req, res) => {
    res.send("Hello from cart express server");
})

// to send data to DB
app.post("/cart", async(req, res) => {
    try {
        const newCartData = await createCartData(req.body);
        res.status(200).json({message: "Data added successfully", newCartData: newCartData});
    } catch (error) {
        res.status(500).json({error: "Failed to add data to database"})
    }
});

// TO GET ALL DATA FROM DB
async function getAllData(){
    try {
        const alldata = await Cartdata.find();
        return alldata;
    } catch (error) {
        throw error;
    }
};

app.get("/cart", async(req, res) => {
    try {
        const getCartItems = await getAllData();
        if(getCartItems.length != 0){
            res.json(getCartItems);
        } else {
            res.status(404).json({error: "Data not found"});
        }
    } catch (error) {
        res.status(500).json({error: "Failed to get data"});
    }
});

// to remove items from cart
async function deleteItemsfromCart(cartId){
    try {
        const deleteItems = await Cartdata.findByIdAndDelete(cartId);
        return deleteItems;
    } catch (error) {
        throw error;
    }
};

app.delete("/cart/:cartId", async(req, res) => {
    try {
        const deleteItems = await deleteItemsfromCart(req.params.cartId);
        if(deleteItems){
            res.status(200).json({message: "Data deleted successfully"});
        }
    } catch (error) {
        res.status(500).json({error: "Failed to delete cart item"});
    }
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
