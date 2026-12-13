class InGameObject {
  constructor(objectTransform)  {
    this.objectTransform = objectTransform;
    this.objectPos = objectTransform.position;
    this.objectRot = objectTransform.rotation;
    this.objectSize = objectTransform.scale;

    // variables to be set by smoothMove for interpolation
    this.lerpPPos;
    this.lerpDest = [];
    this.lerpMoveSpeed;
    this.lerpRefTime;
    this.still = true;

    // pushes this to an array containing all the existing game objects
    objects.push(this);
  }
  
  render() {
    push()

      
      translate(this.objectPos);
      rotate(this.objectRot);
      rect(0-this.objectSize.x*0.5, 0-this.objectSize.y*0.5, this.objectSize.x, this.objectSize.y);
    pop()
  }

  handleMovement() {
    // handles the objects coordinates if it's currently moving via interpolation
    if(!this.still) {
      // the amount of seconds since it started lerping * move speed
      let t = (millis() - this.lerpRefTime) * 0.001 * this.lerpMoveSpeed;
      let v =  sin(t);

      this.objectPos = p5.Vector.lerp(this.lerpPPos, this.lerpDest[0], v);

      if(v >=0.99) {
        this.objectPos = this.lerpDest[0];
        if(this.lerpDest.length > 1) {
          // if there are still destinations to be reached, re-calls the function with the already reached destination cut out

          this.lerpDest = this.lerpDest.slice(1);
          this.smoothMove(this.lerpMoveSpeed, ...this.lerpDest);

        } else {
          
          this.still = true;
        }
        
      }
    }
  }

  // for moving things around with interpolation in RPG menu mode
  smoothMove(speed, ...destinations) {
    this.lerpPPos = this.objectPos;
    this.lerpDest = destinations;
    this.lerpMoveSpeed = speed;
    this.lerpRefTime = millis();
    this.still = false;
  }
}