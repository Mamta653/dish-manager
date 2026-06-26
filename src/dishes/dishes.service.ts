import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Dish } from './dish.entity';
import { DishesGateway } from './dishes.gateway';

const seedData = [
  { dishId: '1', dishName: 'Jeera Rice', imageUrl: 'https://nosh-assignment.s3.ap-south-1.amazonaws.com/jeera-rice.jpg', isPublished: true },
  { dishId: '2', dishName: 'Paneer Tikka', imageUrl: 'https://nosh-assignment.s3.ap-south-1.amazonaws.com/paneer-tikka.jpg', isPublished: true },
  { dishId: '3', dishName: 'Rabdi', imageUrl: 'https://nosh-assignment.s3.ap-south-1.amazonaws.com/rabdi.jpg', isPublished: true },
  { dishId: '4', dishName: 'Chicken Biryani', imageUrl: 'https://nosh-assignment.s3.ap-south-1.amazonaws.com/chicken-biryani.jpg', isPublished: true },
  { dishId: '5', dishName: 'Alfredo Pasta', imageUrl: 'https://nosh-assignment.s3.ap-south-1.amazonaws.com/alfredo-pasta.jpg', isPublished: true },
];

@Injectable()
export class DishesService implements OnModuleInit {
  constructor(
    @InjectRepository(Dish)
    private dishRepository: Repository<Dish>,
    private dishesGateway: DishesGateway,
  ) {}

  async onModuleInit() {
    await this.dishRepository.upsert(seedData, ['dishId']);
    console.log('Database seeded with 5 dishes!');
  }

  async findAll(): Promise<Dish[]> {
    return this.dishRepository.find();
  }

  async togglePublished(dishId: string): Promise<Dish> {
    const dish = await this.dishRepository.findOne({ where: { dishId } });
    dish!.isPublished = !dish!.isPublished;
    const updated = await this.dishRepository.save(dish!);
    void this.dishesGateway.notifyDishUpdated(updated);
    return updated;
  }
}
