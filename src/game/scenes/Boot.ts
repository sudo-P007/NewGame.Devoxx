import { Scene } from 'phaser';

export class Boot extends Scene
{
    constructor ()
    {
        super('Boot');
    }

    preload ()
    {
        //  The Boot Scene is typically used to load in any assets you require for your Preloader, such as a game logo or background.
        //  The smaller the file size of the assets, the better, as the Boot Scene itself has no preloader.

        this.load.setPath('assets');
        this.load.image('background', 'bg.png');
    }

    create ()
    {
        // Generate simple fish texture for small fish
        const graphics = this.add.graphics();
        graphics.fillStyle(0x00aaff, 1.0); // Light blue
        graphics.fillRoundedRect(-12, -6, 24, 12, 3); // Body
        graphics.fillStyle(0x0088cc, 1.0); // Darker blue tail
        graphics.fillTriangle(-14, -4, -14, 4, -20, 0); // Tail
        graphics.fillStyle(0xffffff, 1.0); // Eye
        graphics.fillCircle(8, -2, 2);
        graphics.lineStyle(1, 0x000000, 1.0);
        graphics.strokeRoundedRect(-12, -6, 24, 12, 3);
        graphics.strokeTriangle(-14, -4, -14, 4, -20, 0);
        graphics.strokeCircle(8, -2, 2);
        graphics.generateTexture('fish-small', 40, 16);

        // Big shiny yellow fish for player
        const bigGraphics = this.add.graphics();
        bigGraphics.fillGradientStyle(0xffff88, 0xffff88, 0xffaa00, 0xffaa00, 1);
        bigGraphics.fillRoundedRect(-24, -12, 48, 24, 6); // Larger body
        bigGraphics.fillStyle(0xff6600, 1.0); // Orange dorsal fin
        bigGraphics.fillTriangle(24, -8, 36, -2, 36, 6); // Dorsal fin
        bigGraphics.fillStyle(0xff8800, 1.0); // Side fins
        bigGraphics.fillTriangle(10, -12, 20, -18, 20, -6); // Left side
        bigGraphics.fillTriangle(10, 12, 20, 6, 20, 18); // Right side
        bigGraphics.fillStyle(0xffffff, 1.0); // Eye
        bigGraphics.fillStyle(0xffffff, 1.0); // Eye white
        bigGraphics.fillCircle(16, -6, 5);
        bigGraphics.fillStyle(0x0000ff, 1.0); // Iris
        bigGraphics.fillCircle(16, -6, 3);
        bigGraphics.fillStyle(0x000000, 1.0); // Pupil
        bigGraphics.fillCircle(17, -7, 1.5);
        bigGraphics.fillStyle(0xffff00, 0.8); // Shine highlight
        bigGraphics.fillCircle(8, -4, 6);
        // Mouth
        bigGraphics.lineStyle(2, 0x660000, 1.0);
        bigGraphics.strokeCircle(0, 0, 4);
        bigGraphics.lineStyle(1, 0x000000, 1.0);
        // Gills
        bigGraphics.strokeLine(-10, -8, -2, -8);
        bigGraphics.strokeLine(-10, 0, -2, 0);
        bigGraphics.strokeLine(-10, 8, -2, 8);
        // Scales
        for (let sx = -20; sx < 20; sx += 4) {
            for (let sy = -10; sy < 10; sy += 4) {
                bigGraphics.fillStyle(0xffffff, 0.3);
                bigGraphics.fillCircle(sx, sy, 1);
            }
        }
        bigGraphics.lineStyle(2, 0x444400, 1.0);
        bigGraphics.strokeRoundedRect(-24, -12, 48, 24, 6);
        bigGraphics.strokeTriangle(24, -8, 36, -2, 36, 6);
        bigGraphics.strokeTriangle(24, 8, 36, 2, 36, 14);
        bigGraphics.strokeCircle(16, -6, 5);
        bigGraphics.strokeCircle(16, -6, 3);
        bigGraphics.strokeCircle(17, -7, 1.5);
        bigGraphics.strokeCircle(16, -6, 4);
        bigGraphics.strokeCircle(8, -4, 6);
        bigGraphics.generateTexture('bigfish-gold', 80, 32);
        bigGraphics.destroy();

        this.scene.start('Preloader');
    }
}
