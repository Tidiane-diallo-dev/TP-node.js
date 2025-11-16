const express = require ('express');
const app = express();
const port = 2000;
app.get('/', function (req, res){
    res.setHeader('content-type' , 'text/plain');
    res.send("Welcomme to in the project express");
});

app.use(express.json());
let cars = [
    {"id":1, "brand":"Toyota", "model":"Carolla", "year":2020, "availiable":true, "pricePerDay":25000},
    {"id":2, "brand":"Peugeot", "model":"308", "year":2019, "available":false, "pricePerDay":20000}
]
app.get("/cars", (req,res)=>{
res.json(cars);
});

app.get('/cars/:id', (req, res)=>{
    const id = parseInt(req.params.id);
    const car = cars.find(c => c.id === id);
    if(!car) return res.status(404).json({message: "car not found"});
    res.json(car);
}); 

app.post('/cars', (req, res)=>{
    const newCar = {
        id: cars.lenth ? cars[cars.lenth - 1].id + 1 : 1, brand: "V8", model : "402a", year:"2025", available:undefined, pricPerDay:30000
    };
    cars.push(newCar);
    res.status(201).json(newCar);
});

app.put('/cars/:id', (req, res)=>{
const id = parseInt(req.params.id);
const index = cars.findIndex(c => c.id==id);
if(index === -1)
    return res.statuts(404).json({message: "car not found"});
cars[index] = {id, ...req.body};
res.json(cars[index]);
});

app.delete('/cars/:id', (req, res)=> {
    const id = parseInt(req.params.id);
    const index = cars.findIndex(c => c.id == id);
    if(index == -1)
        return res.status(404).json({message: "car not found"});
        const deletedCar = cars.splice(index, 1);
        res.json(deletedCar[1]);
});

app.get('/cars', (req, res) => {
    let result = [...cars];
    const {brand, avilable, minPrice, maxPrice} = req.query;
    if(brand){
        result = result.filter(car => car.brand.toLowerCase() == brand.toLowerCase());
    }
    if (available) {
        result = result.filter(car => car.available == (available == "true"));
    }
    if (minPrice) {
        result = result.filter(car => car.pricePreDay >= parseInt(minPrice));
    }
     if (maxPrice) {
        result = result.filter(car => car.pricePreDay >= parseInt(maxPrice));
    }
    res.json(result);

})
app.listen(2000, ()=>{
    console.log("server en cours");
})

