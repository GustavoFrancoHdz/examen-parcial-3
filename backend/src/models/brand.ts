import { DataTypes, Model } from "sequelize";
import sequelizeConnection from "../conf/sequelize.connection.ts";

const sequelize = sequelizeConnection.getSequelize();

interface IBrand extends Model {
    id: number;
    name: string;
    description: string;
}

const Brand = sequelize.define<IBrand>(
    "Brand",
    {id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        }, name: {
            type: DataTypes.STRING,
            allowNull: false,
        }, description: {
            type: DataTypes.STRING,
            allowNull: false,
        }
    },
    { timestamps: true },
)

export default Brand;