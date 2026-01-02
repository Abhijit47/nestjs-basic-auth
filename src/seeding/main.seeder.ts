import { faker } from '@faker-js/faker';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { Property } from '../entities/property.entity';
import { PropertyFeature } from '../entities/propertyFeature.entity';
import { PropertyType } from '../entities/propertyType.entity';
import { User } from '../entities/user.entity';

export class MainSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    // We are not using nestjs DI here
    // for createing instance of propertyType entity
    // instead we can access with dataSource
    // getRepository method and define the values directly

    const typeRepo = dataSource.getRepository(PropertyType);
    console.log('Seeding Property Types...');

    const propertyTypes = await typeRepo.save([
      { value: 'Condo' },
      { value: 'Apartment' },
    ]);

    const userFactory = factoryManager.get(User);
    console.log('Seeding Users...');

    const users = await userFactory.saveMany(10);

    const propertyFactory = factoryManager.get(Property);
    const propertyFeatureFactory = factoryManager.get(PropertyFeature);
    console.log('Seeding Properties...');

    const properties = await Promise.all(
      Array.from({ length: 50 }).map(async () => {
        // Create a instance of Property
        // does not save to DB yet
        const property = await propertyFactory.make({
          user: faker.helpers.arrayElement(users),
          type: faker.helpers.arrayElement(propertyTypes),
          propertyFeature: await propertyFeatureFactory.save(),
        });

        // property.type =
        //   propertyTypes[Math.floor(Math.random() * propertyTypes.length)];
        // property.user = users[Math.floor(Math.random() * users.length)];
        return property;
      }),
    );
    const propertyRepo = dataSource.getRepository(Property);

    await propertyRepo.save(properties);

    console.log(
      `Seeded ${propertyTypes.length} property types, ${users.length} users, and ${properties.length} properties.`,
    );
  }
}
