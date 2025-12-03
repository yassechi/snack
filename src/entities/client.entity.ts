import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Commande } from "./commande.entity";


@Entity()
export class Client{

    @PrimaryGeneratedColumn()
    id_client : number;

    @Column({length:100})
    client_name : string;

    @Column({nullable:true})
    birt_date : Date;

    @Column()
    isMarried : boolean;

    @OneToMany(() => Commande, (commande) => commande.id_commande)
    commandes : Commande[];
}