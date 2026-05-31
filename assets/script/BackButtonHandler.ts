import { _decorator, Component, Node, input, Input, KeyCode, sys, director } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('BackButtonHandler')
export class BackButtonHandler extends Component {
    private _lastBackTime: number = 0;
    private _exitInterval: number = 2000; // 2秒内连续点击有效
    private _backTipShowTime: number = 3000; // 提示显示时长
    private _showingBackTip: boolean = false;

    onLoad() {
        // 监听键盘事件
        input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
    }

    onDestroy() {
        input.off(Input.EventType.KEY_DOWN, this.onKeyDown, this);
    }

    private onKeyDown(event: any) {
        // 关键修复：同时监听6（引擎错误值）和8（真机实际值）
        if (sys.os === sys.OS.ANDROID &&
            (event.keyCode === KeyCode.MOBILE_BACK || event.keyCode === 8)) {

            event.stopPropagation(); // 阻止事件冒泡

            const currentTime = Date.now();
            if (currentTime - this._lastBackTime < this._exitInterval) {
                // 第二次点击，退出游戏
                director.end();
            } else {
                // 第一次点击，显示提示
                this.showBackTip();
                this._lastBackTime = currentTime;
            }
        }
    }

    private showBackTip() {
        if (this._showingBackTip) return;

        this._showingBackTip = true;
        // 这里替换为你的提示逻辑（如显示Label、Toast等）
        console.log("再按一次返回键退出游戏");

        // 定时隐藏提示
        setTimeout(() => {
            this._showingBackTip = false;
        }, this._backTipShowTime);
    }
}

