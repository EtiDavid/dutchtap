import { test, expect } from "@playwright/test";
const guest = (page: import("@playwright/test").Page) =>
  page.route("**/api/progress", route => route.fulfill({ status:401, json:{error:"Not signed in"} }));
test("past tense allows switching between options and typing without hiding the correction", async ({page}) => {
  await guest(page);
  await page.goto("/game/past");
  await expect(page.getByRole("heading",{name:"Present → Simple past"})).toBeVisible();
  await expect(page.getByTestId("past-tense-game")).toBeVisible();
  await page.getByRole("button",{name:"Type answer"}).click();
  const field=page.getByRole("textbox",{name:/Type only the past form/});
  await expect(field).toBeVisible();
  await field.fill("nonsense");
  await page.getByRole("button",{name:"Check answer"}).click();
  await expect(page.getByText("Not quite.")).toBeVisible();
  await expect(page.getByRole("button",{name:"Next verb"})).toBeVisible();
  await page.getByRole("button",{name:"Next verb"}).click();
  await page.getByRole("button",{name:"Show options"}).click();
  await expect(page.getByTestId("past-tense-game").locator(".grid button")).toHaveCount(4);
});
