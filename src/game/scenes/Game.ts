import { EventBus } from '../EventBus';
import { Scene, Math, Geom } from 'phaser';

export class Game extends Scene
{
    player: Phaser.Physics.Arcade.Sprite | null = null;
    smallFishes: Phaser.GameObjects.Group | null = null;
    score: number = 0;
    scoreText: Phaser.GameObjects.Text | null = null;
    levelText: Phaser.GameObjects.Text | null = null;
    level: number = 1;
    spawnDelay: number = 1000;
    cursors: Phaser.Types.Input.Keyboard.CursorKeys | null = null;
    keysDown: { [key: string]: boolean } = {};
    background: Phaser.GameObjects.Image | null = null;
        spawnTimer: Phaser.Time.TimerEvent | null = null;

        fishTextureKey = 'fish-small';

    constructor ()
    {
        super('Game');
    }

    create ()
    {
        // Sea theme
        this.cameras.main.setBackgroundColor(0x006994);

        this.background = this.add.image(512, 384, 'background');
        this.background.setAlpha(0.3);

        // HUD
        this.scoreText = this.add.text(16, 16, 'Score: 0', {
            fontFamily: 'Arial', 
            fontSize: 32, 
            color: '#ffffff',
            stroke: '#000000', 
            strokeThickness: 4
        });
        this.scoreText.setDepth(100);

        this.levelText = this.add.text(16, 56, 'Level: 1', {
            fontFamily: 'Arial', 
            fontSize: 32, 
            color: '#ffaa00',
            stroke: '#000000', 
            strokeThickness: 4
        });
        this.levelText.setDepth(100);

        // Player
        this.player = this.physics.add.sprite(512, 384, 'bigfish-gold');
        this.player.setScale(0.8).setDepth(10);
        this.player.setCollideWorldBounds(true);
        this.player.setBounce(0);
        this.player.setDrag(0.999);

        // Group
        this.smallFishes = this.add.group();

        // Input
        this.cursors = this.input.keyboard!.createCursorKeys();
        
        // Listen for key events
        this.input.keyboard!.on('keydown', (event: any) => {
            this.keysDown[event.key.toUpperCase()] = true;
        });
        this.input.keyboard!.on('keyup', (event: any) => {
            this.keysDown[event.key.toUpperCase()] = false;
        });

        // Spawn
        this.spawnTimer = this.time.addEvent({
            delay: this.spawnDelay,
            callback: this.spawnSmallFish,
            callbackScope: this,
            loop: true
        });

        EventBus.emit('current-scene-ready', this);
    }

    update (_time: number, _delta: number)
    {
        if (!this.player) return;

        const speed = 300;
        let vx = 0, vy = 0;
        
        if (this.cursors!.left.isDown || this.keysDown['A']) vx = -speed;
        if (this.cursors!.right.isDown || this.keysDown['D']) vx = speed;
        if (this.cursors!.up.isDown || this.keysDown['W']) vy = -speed;
        if (this.cursors!.down.isDown || this.keysDown['S']) vy = speed;

        this.player.setVelocity(vx, vy);

        // Rotation
        this.player.rotation = Math.Clamp((vx / speed) * 0.3, -0.3, 0.3);

        // Collisions
        if (this.smallFishes) {
            this.smallFishes.getChildren().forEach((fishObj: any) => {
                const fish = fishObj as Phaser.GameObjects.Sprite;
                if (this.player && Geom.Intersects.RectangleToRectangle(this.player!.getBounds(), fish.getBounds())) {
                    this.eatFish(fish);
                }
            });
        }
    }

    spawnSmallFish ()
    {
        if (!this.smallFishes) return;

        const x = Math.Between(100, 924);
        const y = Math.Between(100, 668);
        const smallFish = this.physics.add.sprite(x, y, 'fish-small');
        smallFish.setScale(0.5);
        // Shiny spawn effect
        smallFish.setTint(0xffff88);
        this.tweens.add({
            targets: smallFish,
            duration: 500,
            tint: 0xffffff,
            ease: 'Sine.easeOut'
        });
        smallFish.setVelocity(
            Math.FloatBetween(-50, 50),
            Math.FloatBetween(-50, 50)
        );
        smallFish.setAngularVelocity(Math.Between(-50, 50));
        smallFish.setCollideWorldBounds(true);
        smallFish.setBounce(1);
        this.smallFishes.add(smallFish);

        // Cleanup
        this.time.delayedCall(10000, () => {
            if (smallFish && smallFish.active) smallFish.destroy();
        });
    }

    eatFish (fish: Phaser.GameObjects.Sprite)
    {
        this.tweens.add({
            targets: fish,
            scale: 0,
            alpha: 0,
            duration: 200,
            onComplete: () => {
                fish.destroy();
            }
        });

        this.score += 10;
        if (this.scoreText) {
            this.scoreText.setText('Score: ' + this.score);
        }

        // Level system
        const newLevel = Math.FloorTo(this.score / 200) + 1;
        if (newLevel > this.level) {
            this.level = newLevel;
            this.levelText!.setText('Level: ' + this.level);
            this.spawnDelay = Math.Clamp(300, 1000 - (this.level * 100), 1000);
            if (this.spawnTimer) {
                this.spawnTimer.remove();
                this.spawnTimer = this.time.addEvent({
                    delay: this.spawnDelay,
                    callback: this.spawnSmallFish,
                    callbackScope: this,
                    loop: true
                });
            }
        }

        EventBus.emit('score-update', this.score);

        // Particles
        for (let i = 0; i < 8; i++) {
            const particle = this.add.sprite(fish.x, fish.y, 'fish-small');
            particle.setScale(0.2).setAlpha(1);
            this.tweens.add({
                targets: particle,
                x: '+=' + Math.Between(-50, 50),
                y: '+=' + Math.Between(-50, 50),
                alpha: 0,
                scale: 0,
                duration: 500,
                onComplete: () => {
                    particle.destroy();
                }
            });
        }
    }
}
