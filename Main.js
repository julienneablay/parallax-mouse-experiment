var prevMouseX = 0;
var prevMouseY = 0;
var stage;

var images;
var img1;
var img2;
var rain;

var blurFilter = new PIXI.filters.BlurFilter();
var count;

function Main () {
	images = [];
	this.clicked = false;

	stage = new PIXI.Container(0xffffff);
	stage.hitArea = new PIXI.Rectangle(-500, -500, 1000, 1000);
	console.log(stage.hitArea);

	this.renderer = PIXI.autoDetectRenderer(
		600,
		400,
		{view:document.getElementById("game-canvas")});

	this.renderer.backgroundColor = '0xffffff';

	this.interactiveManager = new PIXI.interaction.InteractionManager(this.renderer);

	img1 = new ParallaxContainer('img/mid.png',2,1000,800);
	img2 = new ParallaxContainer('img/front.png',5,800,600);
	images.push(img1);
	images.push(img2);

	//add parallax elements
	img1.addContainer();
	img2.addContainer();

	stage.hitArea.interactive = true;
	stage.hitArea.onMouseDown = this.changeClick;

	this.update();
}

Main.prototype.update = function() {

	this.checkMouse(this.interactiveManager.mouse.global.x,this.interactiveManager.mouse.global.y);

    //distance from center (0,0) or (300,200);
    var blurAmount = this.lineDistance(this.interactiveManager.mouse.global.x,this.interactiveManager.mouse.global.y) / 20;
    if(blurAmount > 5)
    	blurFilter.blur = 5;

    else
    	blurFilter.blur = blurAmount;

    if(this.clicked)
		img2.container.filters = [blurFilter];
	else
		img1.container.filters = [blurFilter];


	this.renderer.render(stage);
	requestAnimationFrame(this.update.bind(this));
};

Main.prototype.lineDistance = function(locX,locY) {
	var x = locX - 150;
	var y = locY - 100;

	return Math.sqrt(x*x + y*y);
};

Main.prototype.clear = function(){
	for(var i=0;i<3;i++){
		shapes[i].clearStage();
	}
}


Main.prototype.checkMouse = function(coordX,coordY) { //checking mouse coordinates
	if(this.interactiveManager.mouse.originalEvent !=null){
		if(coordX != prevMouseX || coordY != prevMouseY){
			prevMouseX = coordX;
			prevMouseY = coordY;

			for(var i=0;i<images.length;i++){
				images[i].updateLocation(prevMouseX-300,prevMouseY-200);
			}
		}
	}
};

Main.prototype.changeClick = function() {
	this.clicked != this.clicked;
	console.log("clicked?");
};

