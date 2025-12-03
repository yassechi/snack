import { Client } from './client.entity';
import { Column, Entity, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Sandwich } from './sandwich.entity';

@Entity()
export class Commande{

    @PrimaryGeneratedColumn()
    id_commande : number;

    @Column()
    date : Date;

    @ManyToOne(() => Client, (client) => client.commandes )
    client : Client;

    @ManyToMany(() => Sandwich, (sandwich) => sandwich.commandes)
    sandwiches :  Sandwich[];

}