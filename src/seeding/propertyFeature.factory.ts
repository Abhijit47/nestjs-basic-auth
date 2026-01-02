import { Faker } from '@faker-js/faker';
import { setSeederFactory } from 'typeorm-extension';
import { PropertyFeature } from '../entities/propertyFeature.entity';

export const PropertyFeatureFactory = setSeederFactory(
  PropertyFeature,
  (faker: Faker) => {
    const propertyFeature = new PropertyFeature();
    propertyFeature.bedrooms = faker.number.int({ min: 1, max: 5 });
    propertyFeature.bathrooms = faker.number.int({ min: 1, max: 4 });
    propertyFeature.area = faker.number.int({ min: 500, max: 5000 });
    propertyFeature.hasBalcony = faker.datatype.boolean({ probability: 0.7 });
    propertyFeature.hasGardenYard = faker.datatype.boolean({
      probability: 0.5,
    });
    propertyFeature.hasSwimmingPool = faker.datatype.boolean({
      probability: 0.3,
    });

    return propertyFeature;
  },
);
