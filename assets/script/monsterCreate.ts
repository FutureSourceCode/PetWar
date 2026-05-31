import { _decorator, Component, EventMouse, Input, input, instantiate, Node, Prefab } from 'cc';
const { ccclass, property } = _decorator;

let time = 0;

@ccclass('monsterCreate')
export class monsterCreate extends Component {

    @property(Prefab)
    Normal: Prefab = null;
    normal: Node = null;

    @property(Prefab)
    Boss: Prefab = null;
    boss: Node = null;

    isCreate: boolean = true;

    start() {
        this.normalCreate();
        input.on(Input.EventType.MOUSE_DOWN, (event: EventMouse) => {
            if (event.getButton() == 2) {
                this.normalCreate();
            }
        }, this)

    }
    normalCreate() {
        this.normal = instantiate(this.Normal);
        this.node.addChild(this.normal);
    }
    bossCreate() {
        this.boss = instantiate(this.Boss);
        this.node.addChild(this.boss);
    }
    monsterUpdata(deltaTime: number) {
        time += 0.2 * deltaTime
        if (this.isCreate) {
            let n = Math.floor(Math.random() * 10);

            if (n < 8) this.normalCreate();

            this.isCreate = false;
        }
        if (time > 1) {
            time = 0;
            this.isCreate = true;
        }
    }

    update(deltaTime: number) {
        this.monsterUpdata(deltaTime);
    }
}


