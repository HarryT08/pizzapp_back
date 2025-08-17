import { DataSource } from "typeorm";
import { Comanda } from "./entities/Comanda";
import { DetalleComanda } from "./entities/DetalleComanda";
import { Domicilio } from "./entities/Domicilio";
import { MateriaPrima } from "./entities/MateriaPrima";
import { Mesa } from "./entities/Mesa";
import { Persona } from "./entities/Persona";
import { Preparacion } from "./entities/Preparacion";
import { Producto } from "./entities/Producto";
import { Rol } from "./entities/Rol";
import { User } from "./entities/User";
import { CostoProductoTamanio } from "./entities/CostoProductoTamanio";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "localhost",
  username: "root",
  password: "desarrollo2024",
  database: "restaurante_db",
  entities: [
    Comanda,
    DetalleComanda,
    Domicilio,
    MateriaPrima,
    Mesa,
    Persona,
    Preparacion,
    Producto,
    Rol,
    User,
    CostoProductoTamanio
  ],
  synchronize: false,
  logging: false,
});
