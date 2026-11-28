import test from 'node:test';
import assert from 'node:assert/strict';
import { filterMenuDishes, type MenuDish } from './menuFilter';

const sampleDishes: MenuDish[] = [
  {
    id: 'shorshe-ilish',
    name: 'Shorshe Ilish Bhapa',
    bengaliName: 'সর্ষে ইলিশ ভাপা',
    category: 'East Bengal',
    secondaryCategories: ['Fish & Seafood'],
    dietary: 'Non-Veg',
    priceLabel: '₹ 1,450',
    description: 'Padma-style hilsa steamed in stone-ground mustard and green chilli.',
    heritageNote: 'East Bengal riverine classic',
    isChefSpecial: true,
  },
  {
    id: 'aloo-posto',
    name: 'Jhinge Aloo Posto',
    bengaliName: 'ঝিঙে আলু পোস্ত',
    category: 'Vegetarian',
    dietary: 'Veg',
    priceLabel: '₹ 620',
    description: 'Ridge gourd and potatoes folded in creamy white poppy seed paste.',
    heritageNote: 'Zamindari midday staple',
  },
  {
    id: 'kosha-mangsho',
    name: 'North Kolkata Kosha Mangsho',
    bengaliName: 'কষা মাংস',
    category: 'North Kolkata',
    secondaryCategories: ['Mutton & Chicken'],
    dietary: 'Non-Veg',
    priceLabel: '₹ 1,280',
    description: 'Slow-braised Bengal goat in caramelised onion and whole spices.',
    heritageNote: 'Sovabazar heritage recipe',
  },
];

test('filters by primary and secondary categories', () => {
  const fish = filterMenuDishes(sampleDishes, 'Fish & Seafood', 'All', '');
  assert.equal(fish.length, 1);
  assert.equal(fish[0].id, 'shorshe-ilish');

  const specials = filterMenuDishes(sampleDishes, 'Chef Specials', 'All', '');
  assert.equal(specials.length, 1);
  assert.equal(specials[0].id, 'shorshe-ilish');
});

test('filters by dietary preference', () => {
  const veg = filterMenuDishes(sampleDishes, 'All', 'Veg', '');
  assert.equal(veg.length, 1);
  assert.equal(veg[0].id, 'aloo-posto');
});

test('searches English and Bengali dish names case-insensitively', () => {
  const byEnglish = filterMenuDishes(sampleDishes, 'All', 'All', 'poppy');
  assert.equal(byEnglish.length, 1);
  assert.equal(byEnglish[0].id, 'aloo-posto');

  const byBengali = filterMenuDishes(sampleDishes, 'All', 'All', 'কষা');
  assert.equal(byBengali.length, 1);
  assert.equal(byBengali[0].id, 'kosha-mangsho');
});
