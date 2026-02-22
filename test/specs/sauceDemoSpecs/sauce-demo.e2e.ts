import HomePage from "../../pageobjects/home.page";

describe("Sauce Demo MarketPlace MainPage", () => {
  it("Should load the main page Successfully", async () => {
    const expectedBannerMessage =
      "Just a demo site showing off what Sauce can do.";

    await HomePage.open();
    await expect(HomePage.mainContainer).toBeExisting();
    await expect(HomePage.bannerMessage).toHaveText(
      expect.stringContaining(expectedBannerMessage),
    );
  });
});
