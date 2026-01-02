import { Faker } from '@faker-js/faker';
import { setSeederFactory } from 'typeorm-extension';
import { Property } from '../entities/property.entity';

export const PropertyFactory = setSeederFactory(Property, (faker: Faker) => {
  const property = new Property();
  property.name = faker.location.street();
  property.description = faker.lorem.paragraphs({ min: 1, max: 3 });
  property.price = +faker.number.int({ min: 5000, max: 500000 });

  return property;
});
