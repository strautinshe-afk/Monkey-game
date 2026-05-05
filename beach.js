export default class Beach {
    constructor(ctx, width, height, speed, scaleRatio) {
      this.ctx = ctx;
      this.canvas = ctx.canvas;
      this.width = width;
      this.height = height;
      this.speed = speed;
      this.scaleRatio = scaleRatio;
  
      this.x = 0;
      this.y = this.canvas.height - this.height ;
  
      this.beachImage = new Image();
      this.beachImage.src = "images/pixel-beach.png";
    }
  
    update(gameSpeed, frameTimeDelta) {
      this.x -= gameSpeed * frameTimeDelta * this.speed * this.scaleRatio;
    }
  
    draw() {
      this.ctx.drawImage(
        this.beachImage,
        this.x,
        this.y,
        this.width,
        this.height
      );
  
      this.ctx.drawImage(
        this.beachImage,
        this.x + this.width,
        this.y,
        this.width,
        this.height
      );
  
      if (this.x < -this.width) {
        this.x = 0;
      }
    }
  
    reset() {
      this.x = 0;
    }
  }
  