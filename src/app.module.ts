import { Module } from '@nestjs/common';
import { SandwichController } from './controllers/sandwich/sandwich.controller';
import { SandwichService } from './services/sandwich/sandwich.service';
import { ClientController } from './controllers/client/client.controller';
import { ClientService } from './services/client/client.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from './entities/client.entity';
import { Commande } from './entities/commande.entity';
import { Sandwich } from './entities/sandwich.entity';
import { CommandeController } from './controllers/commande/commande.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Client, Sandwich]),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'root',
      database: 'snackdb',
      entities: [
        Client,
        Commande,
        Sandwich
      ],
      synchronize: true,
    }),
  ],
  controllers: [SandwichController, ClientController, CommandeController],
  providers: [SandwichService, ClientService],
})
export class AppModule {}

