import Banana from "./Banana.js";

export default class BananaController {
  BANANA_INTERVAL_MIN = 800; 
  BANANA_INTERVAL_MAX = 2500; 

  nextBananaInterval = null;
  bananas = [];

  constructor(ctx, bananaImageConfig, scaleRatio, speed) {
    this.ctx = ctx;
    this.canvas = ctx.canvas;
    this.bananaImageConfig = bananaImageConfig;
    this.scaleRatio = scaleRatio;
    this.speed = speed;

    this.setNextBananaTime();
  }

  setNextBananaTime() {
    const num = this.getRandomNumber(
      this.BANANA_INTERVAL_MIN,
      this.BANANA_INTERVAL_MAX
    );
    this.nextBananaInterval = num;
  }

  getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
  }

  createBanana() {
    const x = this.canvas.width * 1.5;
    const randomHeightOffset = this.getRandomNumber(20, 100) * this.scaleRatio;
    const y = this.canvas.height - this.bananaImageConfig.height - randomHeightOffset;
    
    const banana = new Banana(
      this.ctx,
      x,
      y,
      this.bananaImageConfig.width,
      this.bananaImageConfig.height,
      this.bananaImageConfig.image
    );

    this.bananas.push(banana);
  }

  update(gameSpeed, frameTimeDelta) {
    if (this.nextBananaInterval <= 0) {
      this.createBanana();
      this.setNextBananaTime();
    }
    this.nextBananaInterval -= frameTimeDelta;

    this.bananas.forEach((banana) => {
      banana.update(this.speed, gameSpeed, frameTimeDelta, this.scaleRatio);
    });

    this.bananas = this.bananas.filter((banana) => banana.x > -banana.width && !banana.collected);
  }

  draw() {
    this.bananas.forEach((banana) => banana.draw());
  }

  collideWith(sprite) {
    let collectedCount = 0;
    this.bananas.forEach((banana) => {
      if (banana.collideWith(sprite)) {
        collectedCount++;
      }
    });
    return collectedCount; 
  }

  reset() {
    this.bananas = [];
  }
}