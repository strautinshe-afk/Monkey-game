export default class Banana {
  constructor(ctx, x, y, width, height, image) {
    this.ctx = ctx;
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.image = image;
    this.collected = false;
  }

  update(speed, gameSpeed, frameTimeDelta, scaleRatio) {
    this.x -= speed * gameSpeed * frameTimeDelta * scaleRatio;
  }

  draw() {
    if (!this.collected) {
      this.ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    }
  }

  collideWith(sprite) {
    if (this.collected) return false;
    
    const adjustBy = 1.2;
    if (
      sprite.x < this.x + this.width / adjustBy &&
      sprite.x + sprite.width / adjustBy > this.x &&
      sprite.y < this.y + this.height / adjustBy &&
      sprite.height + sprite.y / adjustBy > this.y
    ) {
      this.collected = true; 
      return true;
    } else {
      return false;
    }
  }
}