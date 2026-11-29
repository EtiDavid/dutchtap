import {test,expect} from "@playwright/test";
import type {Page} from "@playwright/test";
const guest=async(page:Page)=>{
  await page.route("**/api/auth/me",route=>route.fulfill({status:401,json:{error:"Not signed in"}}));
  await page.route("**/api/flashcards",route=>route.fulfill({status:401,json:{error:"Not signed in"}}));
  await page.route("**/api/progress",route=>route.fulfill({status:401,json:{error:"Not signed in"}}));
};
test("Today opens the accessible daily review queue with study before delayed recall",async({page})=>{
  await guest(page);
  await page.goto("/today");
  await expect(page.getByRole("heading",{name:"Daily Dutch review"})).toBeVisible();
  await expect(page.getByTestId("today-queue")).toBeVisible();
  await page.getByRole("button",{name:"5",exact:true}).click();
  await expect(page.getByText("New sentences per day")).toBeVisible();
  await page.getByRole("button",{name:/Start today's review/i}).click();
  await expect(page.getByTestId("daily-review-card")).toBeVisible();
  await expect(page.getByText("New · study once")).toBeVisible();
  await page.getByRole("button",{name:/studied it/i}).click();
  await expect(page.getByTestId("daily-review-card")).toBeVisible();
});
test("Dictation only uses recorded sentences and gives spelling feedback",async({page})=>{
  await guest(page);
  await page.goto("/dictation");
  await expect(page.getByRole("heading",{name:"Dutch dictation"})).toBeVisible();
  await page.getByRole("button",{name:/Start dictation/i}).click();
  await expect(page.getByTestId("dictation-game")).toBeVisible();
  await page.getByRole("textbox",{name:"Write exactly what you hear"}).fill("incorrect Dutch sentence");
  await page.getByRole("button",{name:"Check spelling"}).click();
  await expect(page.getByText(/Compare your answer with the recorded sentence/i)).toBeVisible();
  await page.getByRole("button",{name:/Next recording/i}).click();
  await expect(page.getByTestId("dictation-game")).toBeVisible();
});
