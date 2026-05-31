import { _decorator, AudioClip, AudioSource, Collider2D, Component, Contact2DType, Director, director, Node, Sprite, tween, Vec3 } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('attack')
export class attack extends Component {

    @property(Node)
    boold: Node = null;

    @property(AudioClip)
    audio: AudioClip = null;

    static defeat: boolean = false;

    start() {

        let collider = this.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, (selfCollider: Collider2D,
            otherCollider: Collider2D,) => {

            if (otherCollider.tag == 4) {
                this.zombiesManage(otherCollider);
                this.blast();
                this.positionUpdate();
            }
        }, this);

    }

    p = new Vec3();
    isAttack: boolean = true;

    move(isAttack: boolean, deltaTime: number) {
        if (isAttack) {
            this.node.getPosition(this.p);
            this.p.x += 100 * deltaTime;
            this.node.setPosition(this.p);
        }

    }

    audioPlay() {
        let player = this.node.parent.getComponent(AudioSource);
        player.playOneShot(this.audio, 1);
    }

    blast() {

        let node = this.node.children[0];
        node.active = true;

        this.node.getComponent(Sprite).enabled = false;
        tween(node.scale).to(0.5, new Vec3(1.5, 1.5),
            {
                onUpdate: (target: Vec3, ratio: number) => {
                    node.scale = target;
                }
            }).start();
        this.scheduleOnce(function () {
            node.active = false;
        }, 0.1);

    }
    positionUpdate() {

        this.scheduleOnce(() => {
            this.node.getComponent(Sprite).enabled = true;
            this.node.setPosition(53, 0);
        }, 0.1);

    }
    elfATK = 0.2;
    zombiesManage(otherCollider: Collider2D) {
        let zombieboold = otherCollider.node.children[1].children[0].getComponent(Sprite);

        zombieboold.fillRange -= this.elfATK;
        console.log(zombieboold.fillRange);

        if (zombieboold.fillRange < 0.2) {
            this.audioPlay();
            director.once(Director.EVENT_AFTER_PHYSICS, () => {

                otherCollider.node.active = false;
                attack.defeat = true;

                this.scheduleOnce(function () {
                    otherCollider.node.destroy();
                }, 0.5);

            }, this);

        }
    }

    update(deltaTime: number) {
        this.move(this.isAttack, deltaTime);

    }
}


