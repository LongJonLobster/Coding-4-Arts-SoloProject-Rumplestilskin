class InGameObject {
  constructor(objectTransform, name)  {
    this.objectTransform = objectTransform;
    this.objectPos = objectTransform.position;
    this.objectRot = objectTransform.rotation;
    this.objectSize = objectTransform.scale;
    // "Name" doubles as the characters used to display the guys. Thank god for unicode!!
    // Originally I did have sprites but they were pixelated and refused to export, which 
    // lead me down a rabbithole of other visual effects and unicode characters to still achieve the vibe
    // I was going for without sprites
    this.name = name;

    // variables to be set by smoothMove for interpolation
    this.lerpPPos;
    this.lerpDest = [];
    this.lerpMoveSpeed;
    this.lerpRefTime;
    this.still = true;

    // pushes this to an array containing all the existing game objects
    objects.push(this);
    // this.listID = objects.length - 1;
  }
  
  render() {
    push()
      translate(this.objectPos);
      rotate(this.objectRot);
      // the Z of the size vector contains the character font size. Strangely necessary and efficient even though its not intuitive
      // came about after I converted to unicode characters 
      textSize(this.objectSize.z);
      textFont("New Courier")
      textAlign(CENTER);
      // this creates a box aligned with the objects actual size and location
      // rect(0-this.objectSize.x*0.5, 0-this.objectSize.y*0.5, this.objectSize.x, this.objectSize.y);
      text(this.name, 0, 0 + this.objectSize.y*0.5 );
    pop()
  }

  handleMovement() {
    // handles the objects coordinates if it's currently moving via interpolation
    if(!this.still) {
      // the amount of seconds since it started lerping * move speed
      let t = (millis() - this.lerpRefTime) * 0.001 * this.lerpMoveSpeed;
      let v =  sin(t);

      // this method is called every frame, letting it interpolate smoothly to the first point on the list
      this.objectPos = p5.Vector.lerp(this.lerpPPos, this.lerpDest[0], v);

      if(v >=0.95) {
        this.objectPos = this.lerpDest[0];
        if(this.lerpDest.length > 1) {
          // if there are still destinations to be reached, re-calls the function with the already reached destination cut out
          // the second destination will now be first on the list and so it will be lerped to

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

  // another failed attempt at getting the bullets to go away once they aren't needed!!!
  // destroy() {
  //   objects.slice(this.listID, this.listID);
  // }
}