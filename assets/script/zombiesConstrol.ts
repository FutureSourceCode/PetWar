import { _decorator, CCBoolean, Collider2D, Component, Contact2DType, Director, director, EPhysics2DDrawFlags, PhysicsSystem2D, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('zombiesConstrol')
export class zombiesConstrol extends Component {


    @property(CCBoolean)
    isDebug: boolean = false;

    static fail: boolean = false;

    protected onLoad(): void {
        if (this.isDebug)
            PhysicsSystem2D.instance.debugDrawFlags = EPhysics2DDrawFlags.All;
        else
            PhysicsSystem2D.instance.debugDrawFlags = EPhysics2DDrawFlags.None;

    }

    start() {
        let collider = this.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
        collider.on(Contact2DType.END_CONTACT, this.onEndContact, this);
    }
    isAttack: boolean = false;

    attack(isAttack: boolean) {

        if (isAttack) {
            this.node.getChildByName('attack').active = true;
        }
    }
    onBeginContact(selfCollider: Collider2D,
        otherCollider: Collider2D) {
        let tag = otherCollider.tag;
        if (tag == 0 || tag == 0.1 || tag == 0.2 || tag == 0.3) {
            this.isContact = false;
            this.isAttack = true;
        }
    }

    onEndContact(selfCollider: Collider2D,
        otherCollider: Collider2D,) {

        let tag = otherCollider.tag;
        if (tag == 2 || tag == 0 || tag == 0.1 || tag == 0.2 || tag == 0.3) {
            director.once(Director.EVENT_AFTER_PHYSICS, () => {
                this.node.getChildByName('attack').active = false;
            }, this);
            this.isAttack = false;
            this.isContact = true;
        }

    }

    isContact: boolean = true;
    p = new Vec3();

    mosterMove(isZombie: boolean, deltaTime: number) {
        if (isZombie) {
            this.node.getPosition(this.p);
            this.p.x -= 100 * deltaTime;
            this.node.setPosition(this.p);
        }
        if (this.p.x < -706) {

            zombiesConstrol.fail = true;

        }
    }

    update(deltaTime: number) {
        this.mosterMove(this.isContact, deltaTime);
        this.attack(this.isAttack);
    }

}


