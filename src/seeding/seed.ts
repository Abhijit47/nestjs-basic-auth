import { DataSource } from 'typeorm';
import { runSeeders, SeederOptions } from 'typeorm-extension';
import { DataSourceOptions } from 'typeorm/browser';
// import { pgConfig } from '../../dbConfig';
import { getDbConfig } from '../config/db.config';
import { MainSeeder } from '../seeding/main.seeder';
import { PropertyFactory } from '../seeding/property.factory';
import { PropertyFeatureFactory } from '../seeding/propertyFeature.factory';
import { UserFactory } from '../seeding/user.factory';

const options: DataSourceOptions & SeederOptions = {
  ...getDbConfig(),
  factories: [PropertyFactory, UserFactory, PropertyFeatureFactory],
  seeds: [MainSeeder],
};

const dataSource = new DataSource(options);
dataSource
  .initialize()
  .then(async () => {
    console.log('Data Source has been initialized!');
    await dataSource.synchronize(true);
    await runSeeders(dataSource);
    console.log('Seeding completed!');
    await dataSource.destroy();
    process.exit(0);
  })
  .catch((error) => console.error(error));
