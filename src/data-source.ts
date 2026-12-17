import './load-env';
import { DataSource, DataSourceOptions } from 'typeorm';
import { typeOrmConfig } from './typeorm.config';

/** Used only by the TypeORM command line, to generate and run migrations. */
export default new DataSource({
  ...(typeOrmConfig as DataSourceOptions),
  // Migrations run only when a command asks for it.
  migrationsRun: false,
});
