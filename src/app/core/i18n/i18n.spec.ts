import { ru } from './ru';
import { uk } from './uk';

describe('i18n dictionaries', () => {
  it('translates the order list sort tooltips', () => {
    for (const dict of [ru, uk]) {
      expect(dict['Más recientes primero']).toBeTruthy();
      expect(dict['Más antiguos primero']).toBeTruthy();
    }
  });

  it('has the same keys in ru and uk', () => {
    expect(Object.keys(ru).sort()).toEqual(Object.keys(uk).sort());
  });
});
