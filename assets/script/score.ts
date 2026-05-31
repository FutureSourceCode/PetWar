import { _decorator, AudioSource, Component, Director, director, Label, Sprite } from 'cc';
const { ccclass, property } = _decorator;
import { attack } from './attack_friend';
import { monsterCreate } from './monsterCreate';
import { zombiesConstrol } from './zombiesConstrol';
import { appoint } from './appoint';

@ccclass('score')
export class score extends Component {

    Score: number = 0;

    start() {

    }

    updateScore(defeat: boolean) {
        if (defeat) {
            this.Score += 1;
            this.displayScore();
            attack.defeat = false;
        }
    }

    displayScore() {
        let label = this.node.getChildByName('Label').getComponent(Label);
        label.string = this.Score.toString();
    }

    gameOver() {
        zombiesConstrol.fail = false;

        let background = director.getScene().scene.children[0].children[1];
        let elfNode = background.children[0];

        let autoCdList = elfNode.getComponentsInChildren(appoint);
        for (let cd of autoCdList) {
            cd.forceResetCd(); // 统一重置冷却
        }

        // 分数归零
        let label = this.node.getChildByName('Label').getComponent(Label);
        label.string = "0";

        // 清理场景怪物
        for (let key in background.children) {
            if (key != '0' && key != '1') {
                director.once(Director.EVENT_AFTER_PHYSICS, () => {
                    background.children[key].active = false;
                }, this);
            }
        }

        background.getComponent(monsterCreate).enabled = false;
        background.getComponent(AudioSource).enabled = false;
        background.children[0].active = false;
        background.children[1].children[0].active = true;
    }

    begin() {
        let background = director.getScene().scene.children[0].children[1];
        background.getComponent(monsterCreate).enabled = true;
        background.getComponent(AudioSource).enabled = true;
        background.children[0].active = true;
        background.children[1].children[0].active = false;

        let elfNode = background.children[0];
        let autoCdList = elfNode.getComponentsInChildren(appoint);
        for (let cd of autoCdList) {
            cd.startGameAutoCd();
        }
    }

    update(deltaTime: number) {
        this.updateScore(attack.defeat);
        if (zombiesConstrol.fail) {
            this.gameOver();
        }
    }
}