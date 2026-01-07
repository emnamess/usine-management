import { Entity, ObjectIdColumn, ObjectId, Column, CreateDateColumn, BeforeInsert } from 'typeorm';

@Entity()
export class Usine {
  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  nom: string;

  @CreateDateColumn()
  dateConstruction: Date;

  @Column()
  statut:boolean;

  @Column()
  nbrEmployee:number;

  @BeforeInsert()
  addEmployees() {
    this.nbrEmployee = (this.nbrEmployee || 0) + 10;
  }
   
}