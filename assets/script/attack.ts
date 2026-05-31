import { _decorator, AudioClip, AudioSource, Collider2D, Component, Contact2DType, Director, director, Node, Sprite, tween, Vec3 } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('attack')
export class attack extends Component {

    @property(Node)
    boold: Node = null;

    @property(AudioClip)
    dog: AudioClip = null;

    @property(AudioClip)
    eyu: AudioClip = null;

    @property(AudioClip)
    wugui: AudioClip = null;

    start() {

        let collider = this.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, (selfCollider: Collider2D,
            otherCollider: Collider2D,) => {
            let tag = otherCollider.tag;
            if (tag == 0.1 || tag == 0.2 || tag == 0.3) {
                this.booldMarage(otherCollider);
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
            this.p.x -= 100 * deltaTime;
            this.node.setPosition(this.p);
        }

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
            this.node.setPosition(-28, 0);
        }, 0.1);

    }

    zombiesATK = 0.1;
    booldMarage(otherCollider: Collider2D) {
        let elfboold = otherCollider.node.children[1].children[0].getComponent(Sprite);

        elfboold.fillRange -= this.zombiesATK;

        if (elfboold.fillRange < 0.2) {

            this.audioPlay(otherCollider);

            director.once(Director.EVENT_AFTER_PHYSICS, () => {

                otherCollider.node.active = false;

                this.scheduleOnce(function () {
                    otherCollider.node.destroy();
                }, 1);

            }, this);

        }
    }

    audioPlay(otherCollider: Collider2D) {
        let player = this.node.parent.getComponent(AudioSource);
        switch (otherCollider.tag) {
            case 0.1:
                player.playOneShot(this.dog, 1);
                break;
            case 0.2:
                player.playOneShot(this.wugui, 1);
                break;
            case 0.3:
                player.playOneShot(this.eyu, 1);
                break;
        }

    }

    update(deltaTime: number) {
        this.move(this.isAttack, deltaTime);

    }
}


