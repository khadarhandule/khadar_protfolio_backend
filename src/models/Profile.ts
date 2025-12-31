import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

class Profile extends Model {}

Profile.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: DataTypes.STRING,
    bio: DataTypes.TEXT,
    location: DataTypes.STRING,
    nationality: DataTypes.STRING,
    availability: DataTypes.STRING,
    dateOfBirth: DataTypes.DATEONLY,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    address: DataTypes.STRING,

    github: DataTypes.STRING,
    twitter: DataTypes.STRING,
    linkedin: DataTypes.STRING,

    expectedSalary: DataTypes.INTEGER,
    ownACar: DataTypes.BOOLEAN,
    haveDrivingLicence: DataTypes.BOOLEAN,
    noticePeriod: DataTypes.STRING,
    immigrationStatus: DataTypes.STRING,
    referees: DataTypes.STRING,
    willingToRelocate: DataTypes.BOOLEAN,
    languages: DataTypes.STRING,
    skills: DataTypes.STRING,
  },
  {
    sequelize,
    tableName: "profiles",
  }
);

export default Profile;
