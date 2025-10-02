import { Sequelize } from "sequelize";

const sequelize = new Sequelize("school", "root","",{
    host:"localhost",
    dialect:"mysql"
})
sequelize.authenticate().then(() => {
    console.log("MySql Database connected");
}).catch((err) => {
    console.log(err);
})

export default sequelize
