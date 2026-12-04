class InGameObject {
  constructor(objectTransform)  {
    this.objectTransform = objectTransform;
    this.objectPos = objectTransform.position;
    this.objectRot = objectTransform.rotation;
    this.objectSize = objectTransform.scale;

    this.lerpPPos;
    this.lerpFPos;
    this.lerpMoveSpeed;
    this.lerpRefTime;
    this.still = true;

    // pushes this to an array containing all the existing game objects
    objects.push(this);
  }
  
  render() {
    push()

      // handles the objects coordinates if it's currently moving via interpolation
      if(!this.still) {
        // the amount of seconds
        let t = (millis() - this.lerpRefTime) * 0.001 * this.lerpMoveSpeed;
        let v =  sin(t);

        this.objectPos = p5.Vector.lerp(this.lerpPPos, this.lerpFPos, v);

        if(v >=0.95) {
          this.still = true;
        }
      }
      
      translate(this.objectPos);
      rotate(this.objectRot);
      rect(0-this.objectSize.x*0.5, 0-this.objectSize.y*0.5, this.objectSize.x, this.objectSize.y);
    pop()
  }

  // for moving things around with interpolation in RPG menu mode
  smoothMove(destination, speed) {
    this.lerpPPos = this.objectPos;
    this.lerpFPos = destination;
    this.lerpMoveSpeed = speed;
    this.lerpRefTime = millis();
    this.still = false;
  }
  
}