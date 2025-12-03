import { Controller, Get, Param } from '@nestjs/common';
import { SandwichService } from 'src/services/sandwich/sandwich.service';

@Controller('sandwich')
export class SandwichController {
  constructor(private readonly sandwichService: SandwichService) {}

  @Get('sandwichs')
  getAllSanwichs() {
    return this.sandwichService.getAllSandwichs();
  }

  @Get('/:id')
  getSandwichById(@Param('id') id: number) {
    return this.sandwichService.getSandwichById(id);
  }
}
