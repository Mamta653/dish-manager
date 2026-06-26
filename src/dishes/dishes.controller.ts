import { Controller, Get, Patch, Param } from '@nestjs/common';
import { DishesService } from './dishes.service';

@Controller('dishes')
export class DishesController {
  constructor(private readonly dishesService: DishesService) {}

  @Get()
  findAll() {
    return this.dishesService.findAll();
  }

  @Patch(':id/toggle')
  togglePublished(@Param('id') id: string) {
    return this.dishesService.togglePublished(id);
  }
}
