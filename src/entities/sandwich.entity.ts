import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Commande } from "./commande.entity";

@Entity()
export class Sandwich{

    @PrimaryGeneratedColumn()
    id_sandwich : number;

    @Column()
    sandwich_name : string;

    @Column({default:true})
    isVegetarian : boolean;

    @Column()
    expired_at : Date;

    @ManyToMany(() => Commande, (commande) => commande.sandwiches)
    commandes : Commande[]

}