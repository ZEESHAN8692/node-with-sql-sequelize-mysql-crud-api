import sequelize from "../config/database.js";
import { Sequelize } from "sequelize";

const Employee = sequelize.define("employee", {
    id:{
        type:Sequelize.INTEGER,
        autoIncrement:true,
        allowNull:false,
        primaryKey:true
    },
    name:Sequelize.STRING,
    email:Sequelize.STRING,

})

export default Employee