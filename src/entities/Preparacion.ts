import {
  Column,
  Entity,
  BaseEntity,
  PrimaryColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { MateriaPrima } from './MateriaPrima';
import { Producto } from './Producto';

@Entity('preparacion')
export class Preparacion extends BaseEntity {

  // PK compuesta: tamanio + id_producto + id_materia
  @PrimaryColumn({ type: 'varchar', length: 255 })
  tamanio: string;

  @PrimaryColumn({ name: 'id_producto', type: 'int' })
  id_producto: number;

  @PrimaryColumn({ name: 'id_materia', type: 'int' })
  id_materia: number;

  @Column({ type: 'int' })
  cantidad: number;

  @ManyToOne(() => Producto, (producto) => producto.preparaciones, {
    onUpdate: 'CASCADE',
  })

  @JoinColumn({ name: 'id_producto', referencedColumnName: 'id' })
  producto: Producto;

  @ManyToOne(() => MateriaPrima, (materiaPrima) => materiaPrima.preparaciones, {
    onUpdate: 'CASCADE',
  })

  @JoinColumn({ name: 'id_materia', referencedColumnName: 'id' })
  materiaPrima: MateriaPrima;

  constructor() {
    super();
  }

  init(id_producto: number, id_materia: number, tamanio: string, cantidad: number): void {
    this.id_producto = id_producto;
    this.id_materia = id_materia;
    this.tamanio = tamanio;
    this.cantidad = cantidad;
  }
}