import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Client } from 'src/entities/client.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ClientService {
  constructor(
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
  ) {}

  getAllClients() {
    return this.clientRepository.find();
  }

  getOneClient(id: number) {
    return this.clientRepository.findOne({ where: { id_client: id } });
  }
}
