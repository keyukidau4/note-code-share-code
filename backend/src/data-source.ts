import { DataSource } from "typeorm";
import { Monaco } from "./models/Monaco";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",
  password: "",
  database: "monaco_code",
  synchronize: true,
  logging: false,
  entities: [Monaco],
  migrations: [],
  subscribers: [],
});
