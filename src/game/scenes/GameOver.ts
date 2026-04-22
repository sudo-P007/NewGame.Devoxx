import { EventBus } from '../EventBus';
import { Scene } from 'phaser';

export class GameOver extends Scene
{
    camera!: Phaser.Cameras.Scene2D.Camera;
    background!: Phaser.GameObjects.Image;
    gameOverText!: Phaser.GameObjects.Text;
    scoreText!: Phaser.GameObjects.Text;
    restartText!: Phaser.GameObjects.Text;

    constructor ()
    {
        super('GameOver');
    }

    create ()
    {
        this.camera = this.cameras.main;
        this.camera.setBackgroundColor(0x003366); // Dark sea

        this.background = this.add.image(512, 384, 'background').setAlpha(0.5);

        this.gameOverText = this.add.text(512, 300, 'Game Over', {
            fontFamily: 'Arial Black', fontSize: 64, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
        }).setOrigin(0.5).setDepth(100);

        // Placeholder score - in full impl, pass via EventBus
        this.scoreText = this.add.text(512, 400, 'Final Score: 0', {
            fontFamily: 'Arial Black', fontSize: 48, color: '#00ff88',
            stroke: '#000000', strokeThickness: 6,
            align: 'center'
        }).setOrigin(0.5).setDepth(100);

        this.restartText = this.add.text(512, 500, 'Press SPACE to Restart', {
            fontFamily: 'Arial', fontSize: 32, color: '#ffffff',
            stroke: '#000000', strokeThickness: 4,
            align: 'center'
        }).setOrigin(0.5).setDepth(100);

        this.input.keyboard?.on('keydown-SPACE', this.changeScene, this);
        
        EventBus.emit('current-scene-ready', this);
    }

    changeScene ()
    {
        this.scene.start('MainMenu');
    }
}
