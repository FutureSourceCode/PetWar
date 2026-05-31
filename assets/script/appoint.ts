import { _decorator, Component, director, EventTouch, instantiate, Node, Prefab, Sprite } from 'cc';

const { ccclass, property } = _decorator;

enum cdTime {
    DOG_TIME = 8,
    WUGUI_TIME = 14,
    EYU_TIME = 17,
    DEFAULT_TIME = 3
}

@ccclass('appoint')
export class appoint extends Component {

    @property(Prefab)
    Elf: Prefab = null;
    @property(Prefab)
    Zombie: Prefab = null;

    private isCooling: boolean = false;
    private totalCdTime: number = cdTime.DEFAULT_TIME;
    private cdSprite: Sprite = null!;

    onLoad() {
        this.cdSprite = this.node.children[0].getComponent(Sprite);
        this.forceResetCd();
    }

    start() {
        this.event();
    }

    // 游戏重启/死亡时，强制重置冷却状态
    public forceResetCd() {
        this.unscheduleAllCallbacks();
        this.isCooling = false;
        if (this.cdSprite) {
            this.cdSprite.fillRange = 1;
        }
    }

    // 开始游戏时调用，直接开始冷却
    public startGameAutoCd() {
        this.forceResetCd();
        this.setCdTimeByName(this.node.name);
        this.startCoolDown();
    }

    event() {
        this.node.off(Node.EventType.TOUCH_START);
        this.node.off(Node.EventType.TOUCH_CANCEL);
        this.node.off(Node.EventType.TOUCH_END);

        this.node.on(Node.EventType.TOUCH_START, () => {
            this.node.setScale(0.067, 0.18);
        }, this);

        this.node.on(Node.EventType.TOUCH_CANCEL, () => {
            this.node.setScale(0.057, 0.17);
        }, this);

        this.node.on(Node.EventType.TOUCH_END, () => {
            this.node.setScale(0.057, 0.17);
            if (this.isCooling) return;

            this.createElf();
            this.startCoolDown();
        }, this);
    }

    private setCdTimeByName(name: string) {
        switch (name) {
            case 'role_01': this.totalCdTime = cdTime.WUGUI_TIME; break;
            case 'role_02': this.totalCdTime = cdTime.DOG_TIME; break;
            case 'role_03': this.totalCdTime = cdTime.EYU_TIME; break;
            default: this.totalCdTime = cdTime.DEFAULT_TIME; break;
        }
    }

    private startCoolDown() {
        this.isCooling = true;
        this.cdSprite.fillRange = 1;
        this.unscheduleAllCallbacks();

        this.schedule(() => {
            this.cdSprite.fillRange -= 1 / (this.totalCdTime * 60);
            if (this.cdSprite.fillRange <= 0) this.cdSprite.fillRange = 0;
        }, 0);

        this.scheduleOnce(() => {
            this.unscheduleAllCallbacks();
            this.cdSprite.fillRange = 0;
            this.isCooling = false;
        }, this.totalCdTime);
    }

    createElf() {
        const elf = instantiate(this.Elf);
        const parent = director.getScene().children[0].children[1];
        parent.addChild(elf);
    }

    onDestroy() {
        this.unscheduleAllCallbacks();
    }
}