import { Repository } from 'typeorm';
import { Sandwich } from './../../entities/sandwich.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class SandwichService {

    constructor(
        @InjectRepository(Sandwich)
        private readonly sandwichRepository : Repository<Sandwich>
    ){}

    getAllSandwichs(){
        return this.sandwichRepository.find();
    }

    getSandwichById(id:number){
        return this.sandwichRepository.findOne({where:{id_sandwich:id}});
    }

    

}
