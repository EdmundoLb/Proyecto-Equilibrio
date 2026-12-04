import * as migration_20261017_123320_initial from './20261017_123320_initial';
import * as migration_20261204_232413_roles_y_contacto from './20261204_232413_roles_y_contacto';

export const migrations = [
  {
    up: migration_20261017_123320_initial.up,
    down: migration_20261017_123320_initial.down,
    name: '20261017_123320_initial',
  },
  {
    up: migration_20261204_232413_roles_y_contacto.up,
    down: migration_20261204_232413_roles_y_contacto.down,
    name: '20261204_232413_roles_y_contacto'
  },
];
