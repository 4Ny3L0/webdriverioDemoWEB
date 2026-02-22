export default class MainPage {
  private readonly baseUrl = "https://sauce-demo.myshopify.com";

  public get tagLine() {
    return $("#tagline");
  }

  public open(path: string) {
    if (path) {
      return browser.url(`${this.baseUrl}/${path}`);
    }
    return browser.url(`${this.baseUrl}/`);
  }
}
