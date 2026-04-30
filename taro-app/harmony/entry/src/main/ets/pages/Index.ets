import Url from '@ohos.url';
import { HostPageState, InjectObject, TaroWebContainer, TaroWebController } from '@hybrid/web-container';

@Entry
@Component
struct Index {
  @State pageState: HostPageState = HostPageState.PageInit;
  @State taroWebController: TaroWebController = new TaroWebController();

  private nativeObj: InjectObject = {};

  onBackPress(): boolean {
    if (this.taroWebController.accessBackward()) {
      this.taroWebController.backward();
      return true;
    }
    return false;
  }

  onPageShow(): void {
    this.pageState = HostPageState.PageOnShow;
  }

  onPageHide(): void {
    this.pageState = HostPageState.PageOnHide;
  }

  webUrl(): string {
    return 'resource://rawfile/index.html';
  }

  webUrlPrefix(): string {
    try {
      const url = Url.URL.parseURL(this.webUrl());
      return `${url.protocol}//${url.host}/`;
    } catch (err) {
      return '';
    }
  }

  build() {
    Column() {
      TaroWebContainer({
        pageState: this.pageState,
        webUrl: this.webUrl(),
        webUrlPrefix: this.webUrlPrefix(),
        useCache: false,
        taroWebController: this.taroWebController,
        isFullScreen: true,
        injectObj: this.nativeObj,
        forceDarkAccess: true,
        showCapsule: false
      })
        .width('100%')
        .height('100%')
    }
    .height('100%')
    .width('100%')
  }
}
