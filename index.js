import express from 'express';
import sequelize from './app/config/database.js';
import Employee from './app/model/employeeModel.js';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

sequelize.sync().then(() => {
    console.log('Database synced successfully');
}).catch((err) => {
    console.log(err);
});

// All Routes 
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Employee Routes

app.get("/employee",async(req, res)=>{
    try {
        const employees = await Employee.findAll();
        res.status(200).send({
            status:"success",
            message:"Employee list fetched successfully",
            data:employees
        });
    } catch (error) {
        res.status(500).send(error);
        
    }
})

app.get("/employee/:id",async(req, res)=>{
    try {
        const {id} = req.params;
        const employee = await Employee.findByPk(id);
        if(!employee){
            res.status(404).send({
                status:"error",
                message:"Employee not found"
            })
        }

        res.status(200).send({
            status:"success",
            message:"Employee fetched successfully",
            data:employee
        });
        
    } catch (error) {
        res.status(500).send(error);
        
    }
})
app.post("/create-employee",async(req, res)=>{
    try {
        const {name,email} = req.body
        const employee = await Employee.create({name,email});
        res.status(200).send({
            status:"success",
            message:"Employee created successfully",
            data:employee
        });
        
    } catch (error) {
        res.status(500).send(error);
        
    }
})
app.put("/employee/:id",async(req, res)=>{
    try {
        const {id}= req.params;
        const employee = await Employee.findByPk(id);
        if(!employee){
            res.status(404).send({
                status:"error",
                message:"Employee not found"
            })
        }

        const {name , email }= req.body;
        const updatedEmployee = await Employee.update({name,email},{where:{id}});
        res.status(200).send({
            status:"success",
            message:"Employee updated successfully",
            data:updatedEmployee
        });
    } catch (error) {
        res.status(500).send(error);
        
    }
})
app.delete("/employee/:id",async(req, res)=>{
    try {
        const employee = await Employee.destroy({where:{id:req.params.id}});
        res.status(200).send({
            status:"success",
            message:"Employee deleted successfully",
            data:employee
        });
        
    } catch (error) {
        res.status(500).send(error);
        
    }
})



const port = 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

