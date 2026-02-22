import MainPage from "./main.page";

class HomePage extends MainPage {
  public get mainContainer() {
    return $("#main");
  }

  public get bannerMessage() {
    return super.tagLine;
  }

  public open() {
    return super.open("");
  }
}

export default new HomePage();
