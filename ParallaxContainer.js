function ParallaxContainer(imageURL,depth,imgWidth,imgLength){
	this.container = PIXI.Sprite.fromImage(imageURL);
	this.imgWidth = imgWidth;
	this.imgLength = imgLength;
	this.scale = (this.imgWidth - 600)/2;
	this.x = -(this.scale);
	this.y = -(this.scale);
	this.container.x = -(this.scale);
	this.container.y = -(this.scale);
	this.depth = depth;

	this.newCoord = {tempX:0,
				tempY:0};
}

ParallaxContainer.prototype.updateLocation = function(locX,locY) {

	//for x coord
	var newX = -((locX/this.depth));
	var newY = -((locY/this.depth));

	if(Math.abs(newX) < this.scale){
		this.x = newX;
		var tween1 = TweenLite.to(this.newCoord,.5,{tempX:newX,onUpdate:tweenLocationX,onUpdateScope:this,overwrite:"auto"})
	}
	//for y coord
	if(Math.abs(newY) < this.scale){
		this.y = newY;
		var tween2 = TweenLite.to(this.newCoord,.5,{tempY:newY,onUpdate:tweenLocationY,onUpdateScope:this,overwrite:"auto"})
	}
	
	
};

function tweenLocationX(){
	this.container.x = this.newCoord.tempX - this.scale;
}

function finalLocationX(){
	newCoord.tempX = this.x-this.scale;
}

function tweenLocationY(){
	this.container.y = this.newCoord.tempY - this.scale;
}

function finalLocationY(){
	newCoord.tempY = this.y;
}

ParallaxContainer.prototype.addContainer = function() {
	stage.addChild(this.container);
};


