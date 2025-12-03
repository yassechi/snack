import { Controller, Get, Param } from '@nestjs/common';
import { ClientService } from 'src/services/client/client.service';

@Controller('client')
export class ClientController {
  
    constructor(private clientService : ClientService){}



    @Get('clients')
    Fatima(){
        return this.clientService.getAllClients();
    }

    @Get('xxx/:id')
    aicha(@Param('id') id:number){
        return this.clientService.getOneClient(id);
    }


  
}
