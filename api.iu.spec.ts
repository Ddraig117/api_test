import { test, expect } from '@playwright/test';


interface Character {
  
  name: string;
  species: string;
  
}

test('test api singin', async ({ page }) => {
  const characterId = 2; 
  const apiUrl = `https://rickandmortyapi.com/api/character/${characterId}`;

  const response = await page.request.get(apiUrl);
  const characterData: Character = await response.json();

  
  expect(response.ok()).toBeTruthy();
  expect(characterData.name).toBe('Morty Smith'); 

  await page.goto('https://github.com/login'); 
 await page.getByRole('textbox', {name :'Username or email address'}).fill( characterData.name);
 
await page.getByRole('textbox', {name :'Password'}).fill(characterData.species);

   await page.pause()
  
  

});
