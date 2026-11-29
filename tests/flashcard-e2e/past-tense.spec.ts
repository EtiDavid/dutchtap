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

test("past tense exposes recorded replay and audio controls before and after submission", async ({page}) => {
  await guest(page);
  await page.goto("/game/past");
  await expect(page.getByTestId("past-tense-game")).toBeVisible();
  await expect(page.getByRole("button",{name:"Autoplay: on"})).toHaveAttribute("aria-pressed","true");
  await expect(page.getByRole("button",{name:"Play present tense",exact:true})).toBeVisible();
  await page.getByRole("button",{name:"Listening first: off"}).click();
  await expect(page.getByRole("button",{name:"Listening first: on"})).toHaveAttribute("aria-pressed","true");
  await page.getByTestId("past-tense-game").locator(".grid button").first().click();
  await expect(page.getByRole("button",{name:"Play full past tense"})).toBeVisible();
  await page.getByRole("button",{name:"Play full past tense"}).click();
  await page.getByRole("button",{name:"Next verb"}).click();
  await expect(page.getByRole("button",{name:"Play full past tense"})).toHaveCount(0);
});
