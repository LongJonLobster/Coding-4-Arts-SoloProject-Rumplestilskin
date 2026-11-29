class InGameObject {
  constructor(objectPos, objectRot, objectSize)  {
    this.objectPos = objectPos;
    this.objectRot = objectRot;
    this.objectSize = objectSize;
  }
  
  maintain() {
    push()
      translate(this.objectPos.x, this.objectPos.y);
      rotate(this.objectRot);
      rect(0-this.objectSize.x*0.5, 0-this.objectSize.y*0.5, this.objectSize.x, this.objectSize.y);
    pop()

  }
}