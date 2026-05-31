import { _decorator, Collider2D, Component, Contact2DType, Director, director, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('elfConstrol')
export class elfConstrol extends Component {


    start() {
        let collider = this.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
        collider.on(Contact2DType.END_CONTACT, this.onEndContact, this);
    }

    onBeginContact(
        selfCollider: Collider2D,
        otherCollider: Collider2D) {
        if (otherCollider.tag == 1 || otherCollider.tag == 4) {
            this.isContact = false;
            this.isAttack = true;

        }
    }

    onEndContact(selfCollider: Collider2D,
        otherCollider: Collider2D) {
        if (otherCollider.tag == 1 || otherCollider.tag == 4) {
            director.once(Director.EVENT_AFTER_PHYSICS, () => {
                this.node.getChildByName('attack').active = false;
            }, this);
            this.isContact = true;
            this.isAttack = false;
        }
    }

    isContact: boolean = true;

    p = new Vec3();
    move(ismove: boolean, deltaTime: number) {
        if (ismove) {
            this.node.getPosition(this.p);
            this.p.x += 100 * deltaTime;
            this.node.setPosition(this.p);
        }
        if (this.p.x > 1180) {
            director.once(Director.EVENT_AFTER_PHYSICS, () => {
                this.node.destroy();
            }, this)

        }
    }
    isAttack: boolean = false;

    attack(isAttack: boolean) {

        if (isAttack) {
            this.node.getChildByName('attack').active = true;
        }
    }

    update(deltaTime: number) {
        this.move(this.isContact, deltaTime);
        this.attack(this.isAttack);
    }
}


