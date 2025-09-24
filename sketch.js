var Engine = Matter.Engine;
var World = Matter.World;
var Bodies = Matter.Bodies;
var Body = Matter.Body;
var Mouse = Matter.Mouse;
var Constraint = Matter.Constraint;
var MouseConstraint = Matter.MouseConstraint;
var Composites = Matter.Composites;
var Events = Matter.Events;

var engine;
var cueBall;
var walls = [];
var balls;
var holes = [];
var colouredballs = [];
var redballs = [];
var obstacles = [];

var cueball;
var cueConstraint;
var level;
let mySelect;
var cueball_counter = 0;
var select_checker = 0;
var colouredball_drop_counter = 0;
var isCueballMoving = false;

function setup() {
    createCanvas(800, 600);
    engine = Engine.create();
    engine.world.gravity.y = 0;
    
    mySelect = createSelect();
    mySelect.position(0, 50);

    // Add color options.
    mySelect.option(' ');
    mySelect.option('MODE 1', 1);
    mySelect.option('MODE 2', 2);
    mySelect.option('MODE 3', 3);
    mySelect.option('MODE 4', 4);
    
    mySelect.changed(updateLevel);
    
    myTable = new Table();
    myTable.generateBalls();
    myTable.setupTable();
    myTable.setupCueball();
    
    myTable = new Table();
    resetGame();
}

function updateLevel(){
    level = parseInt(mySelect.value());
    select_checker = 1;
    mySelect.remove();
    resetGame();
    
    
}

function resetGame(){
    
    colouredballs = [];
    redballs = [];
    myTable.setupTable();
    myTable.generateBalls();
    myTable.setupCueball();
}

function draw() {
    background(255);
    Engine.update(engine);
    
    push();
    fill(0);
    text("Instructions: Select a mode to play, press b to place a cueball, use mouse to aim and left click to shoot", 0, 40)
    pop();
    push();
    myTable.drawTable();
    myTable.drawBalls();
    myTable.drawCueball();
    myTable.removeMarkedBalls();
}


class Table{
    
    constructor(){
        this.X = 100; 
        this.Y = 150; 
        this.W = 600; 
        this.H = 300;
        this.BallSize = 4;
        this.HoleSize = 8;
        this.accerleration = new createVector(0, 0);
        this.velocity = new createVector(0, 0);
    }
    
    setupTable(){
        
        //top left wall
        var wall1 = Bodies.rectangle(this.X+this.W/4, this.Y-this.HoleSize, this.W/2-this.HoleSize*2, this.HoleSize*2, {isStatic:true, restitution: 1});
        //top right wall
        var wall2 = Bodies.rectangle(this.X+this.W/2+this.W/4, this.Y-this.HoleSize, this.W/2-this.HoleSize*2, this.HoleSize*2, {isStatic:true, restitution: 1});
        //bottom left wall
        var wall3 = Bodies.rectangle(this.X+this.W/4, this.Y+this.H+this.HoleSize, this.W/2-this.HoleSize*2, this.HoleSize*2, {isStatic:true, restitution: 1});
        //bottom right wall
        var wall4 = Bodies.rectangle(this.X+this.W/2+this.W/4, this.Y+this.H+this.HoleSize, this.W/2-this.HoleSize*2, this.HoleSize*2, {isStatic:true, restitution: 1});
        //left wall
        var wall5 = Bodies.rectangle(this.X-this.HoleSize, this.Y+this.H/2, this.HoleSize*2, this.H-this.HoleSize*2, {isStatic:true, restitution: 1});
        //right wall
        var wall6 = Bodies.rectangle(this.X+this.W+this.HoleSize, this.Y+this.H/2, this.HoleSize*2, this.H-this.HoleSize*2, {isStatic:true, restitution: 1});
        
        walls.push(wall1);
        walls.push(wall2);
        walls.push(wall3);
        walls.push(wall4);
        walls.push(wall5);
        walls.push(wall6);
        
        var hole1 = Bodies.circle(this.X, this.Y, this.HoleSize, {isStatic:true, collisionFilter: false});
        
        var hole2 = Bodies.circle(this.X, this.Y+this.H, this.HoleSize, {isStatic:true, collisionFilter: false});
        
        var hole3 = Bodies.circle(this.X+this.W, this.Y, this.HoleSize, {isStatic:true, collisionFilter: false});
        
        var hole4 = Bodies.circle(this.X+this.W, this.Y+this.H, this.HoleSize, {isStatic:true, collisionFilter: false});
        
        var hole5 = Bodies.circle(this.X+this.W/2, this.Y, this.HoleSize, {isStatic:true, collisionFilter: false});
        
        var hole6 = Bodies.circle(this.X+this.W/2, this.Y+this.H, this.HoleSize, {isStatic:true,collisionFilter: false});
        
        holes.push(hole1);
        holes.push(hole2);
        holes.push(hole3);
        holes.push(hole4);
        holes.push(hole5);
        holes.push(hole6);
        
        if(level == 4){
            //obstacles
            var obstacles1 = Bodies.polygon(this.X+50, this.Y+50, 3, 15, {isStatic:true, restitution: 1});
            
            var obstacles2 = Bodies.polygon(this.X+this.W-50, this.Y+50, 3, 15, {isStatic:true, restitution: 1});
            
            var obstacles3 = Bodies.polygon(this.X+50, this.Y+this.H-50, 3, 15, {isStatic:true, restitution: 1});
            
            var obstacles4 = Bodies.polygon(this.X+this.W-50, this.Y+this.H-50, 3, 15, {isStatic:true, restitution: 1});
            
            var obstacles5 = Matter.Bodies.circle(this.X+this.W/2, this.Y+50, this.HoleSize*1.5, {isStatic:true, restitution: 1});
            
            var obstacles6 = Matter.Bodies.circle(this.X+this.W/2, this.Y+this.H-50, this.HoleSize*1.5, {isStatic:true, restitution: 1});
            
            obstacles.push(obstacles1);
            obstacles.push(obstacles2);
            obstacles.push(obstacles3);
            obstacles.push(obstacles4);
            obstacles.push(obstacles5);
            obstacles.push(obstacles6);
            
            World.add(engine.world, [wall1, wall2, wall3, wall4, wall5, wall6, hole1, hole2, hole3, hole4, hole5, hole6, 
                                     obstacles1, obstacles2, obstacles3, obstacles4, obstacles5, obstacles6]);
        }
        else{
            World.add(engine.world, [wall1, wall2, wall3, wall4, wall5, wall6, hole1, hole2, hole3, hole4, hole5, hole6]);
        }
        
        
        
        Events.on(engine, 'beforeUpdate', function (event) {
            
            if (cueball_counter === 1){
                myTable.checkCollisionWithWalls(cueball, [wall1, wall2, wall3, wall4, wall5, wall6]);
                myTable.checkCollisionWithColouredBalls(cueball, colouredballs);
                myTable.checkCollisionWithRedBalls(cueball, redballs);
                
                
                
                // Check for collisions and remove balls
                for (var i = 0; i < colouredballs.length; i++) {
                    if (myTable.checkCollisionWithHoles(colouredballs[i])) {
                        Body.setPosition(colouredballs[i], colouredballs[i].originalposition);
                        colouredball_drop_counter += 1;
                        Body.setVelocity(colouredballs[i], { x: 0, y: 0 });
                        if(colouredball_drop_counter === 2){
                            console.log("YOU DROPPED 2 COLOURED BALLS!");
                            push();
                            fill(255,0,0);
                            text("YOU DROPPED 2 COLOURED BALLS", 100, 60)
                            pop();
                        }
                    }
                }

                for (var j = 0; j < redballs.length; j++) {
                    if (myTable.checkCollisionWithHoles(redballs[j])) {
                        redballs[j].remove = true;

                    }
                }
                if (cueball_counter === 1){
                    if (myTable.checkCollisionWithHoles(cueball)) {
                        World.remove(engine.world, cueball);
                        Body.setPosition(cueball, 100000, 100000);
                        cueball.remove = true;
                        cueball_counter = 0;
                    }
                }
            }
            
            
            
        });
    }
    

    drawTable(){
        
        fill(72, 38, 13);
        for(var i=0; i<walls.length;i++){
            drawVertices(walls[i].vertices);
        }
        fill(34, 139, 34);
        rect(100, 150, 600, 300);
        fill(0);
 
        
        for(var i=0; i<holes.length;i++){
            drawVertices(holes[i].vertices);
        }
        if(level == 4){
            fill(72, 38, 13);
            for(var i=0; i<obstacles.length;i++){
                drawVertices(obstacles[i].vertices);
            }
        }
        
        push();
        stroke(255);
        //the line
        line(this.X+this.W/5, this.Y+this.BallSize, this.X+this.W/5, this.Y+this.H-this.BallSize);
        noFill();
        //the curve
        arc(this.X+this.W/5, this.Y+this.H/2-this.BallSize, this.X, this.X, TWO_PI-PI-HALF_PI, PI+HALF_PI);
        pop();
        
        
        
        
    }
    generateBalls(){
        if(level === 4){
            var blueball = Bodies.circle(this.X+this.W/2, this.Y+this.H/2, this.BallSize, {restitution:1,friction:.2, value: "blueball", originalposition:{x:this.X+this.W/2, y:this.Y+this.H/2}, randomposition:{x:random(150, 650), y:random(100, 400)}, velocity: { x: 0, y: 0 }});
        
            var orangeball = Bodies.circle(this.X+this.W/5, this.Y+this.H/2, this.BallSize, {restitution:1,friction:.2, value: "orangeball", originalposition:{x:this.X+this.W/5, y:this.Y+this.H/2}, randomposition:{x:random(150, 650), y:random(100, 400)}, velocity: { x: 0, y: 0 }});

            var greenball = Bodies.circle(this.X+this.W/5, this.Y+this.H/3-this.BallSize, this.BallSize, {restitution:1,friction:.2, value: "greenball", originalposition:{x:this.X+this.W/5, y:this.Y+this.H/3-this.BallSize}, randomposition:{x:random(150, 650), y:random(100, 400)}, velocity: { x: 0, y: 0 }});

            var yellowball = Bodies.circle(this.X+this.W/5, this.Y+this.H/1.5-this.BallSize, this.BallSize, {restitution:1,friction:.2, value: "yellowball", originalposition:{x:this.X+this.W/5, y:this.Y+this.H/1.5-this.BallSize}, randomposition:{x:random(150, 650), y:random(100, 400)}, velocity: { x: 0, y: 0 }});

            var pinkball = Bodies.circle(this.X+this.W-this.W/4-this.BallSize-2, this.Y+this.H/2, this.BallSize, {restitution:1,friction:.2, value: "pinkball", originalposition:{x:this.X+this.W-this.W/4-this.BallSize-2, y:this.Y+this.H/2}, randomposition:{x:random(150, 650), y:random(100, 400)}, velocity: { x: 0, y: 0 }});

            var blackball = Bodies.circle(this.X+this.W-this.W/10+this.BallSize, this.Y+this.H/2, this.BallSize, {restitution:1,friction:.2, value: "blackball", originalposition:{x:this.X+this.W-this.W/10+this.BallSize, y:this.Y+this.H/2}, randomposition:{x:random(150, 650), y:random(100, 400)}, velocity: { x: 0, y: 0 }});

            colouredballs.push(blueball);
            colouredballs.push(orangeball);
            colouredballs.push(greenball);
            colouredballs.push(yellowball);
            colouredballs.push(pinkball);
            colouredballs.push(blackball);
            


            //red balls

            //first row
            var ball1 = Bodies.circle(this.X+this.W-this.W/4-2, this.Y+this.H/2, this.BallSize,{restitution:1,friction:.2});

            var ball2 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize, this.Y+this.H/2+this.BallSize/2, this.BallSize, {restitution:1,friction:.2});

            var ball3 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize, this.Y+this.H/2-this.BallSize/2, this.BallSize, {restitution:1,friction:.2});

            var ball4 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*3+1, this.Y+this.H/2-this.BallSize*2, this.BallSize, {restitution:1,friction:.2});

            var ball5 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*3+1, this.Y+this.H/2+this.BallSize/4, this.BallSize, {restitution:1,friction:.2});

            var ball6 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*3+1, this.Y+this.H/2+this.BallSize*2, this.BallSize, {restitution:1,friction:.2});

            var ball7 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*5, this.Y+this.H/2+this.BallSize*3, this.BallSize, {restitution:1,friction:.2});

            var ball8 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*5, this.Y+this.H/2+this.BallSize, this.BallSize, {restitution:1,friction:.2});

            var ball9 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*5, this.Y+this.H/2-this.BallSize, this.BallSize, {restitution:1,friction:.2});

            var ball10 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*5, this.Y+this.H/2-this.BallSize*3, this.BallSize, {restitution:1,friction:.2});

            var ball11 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*7, this.Y+this.H/2+this.BallSize*4, this.BallSize, {restitution:1,friction:.2});

            var ball12 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*7, this.Y+this.H/2+this.BallSize*2, this.BallSize, {restitution:1,friction:.2});

            var ball13 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*7, this.Y+this.H/2, this.BallSize, {restitution:1,friction:.2});

            var ball14 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*7, this.Y+this.H/2-this.BallSize*2, this.BallSize, {restitution:1,friction:.2});

            var ball15 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*7, this.Y+this.H/2-this.BallSize*4, this.BallSize, {restitution:1,friction:.2});

            redballs.push(ball1);   
            redballs.push(ball2);
            redballs.push(ball3);
            redballs.push(ball4);
            redballs.push(ball5);
            redballs.push(ball6);
            redballs.push(ball7);
            redballs.push(ball8);
            redballs.push(ball9);
            redballs.push(ball10);
            redballs.push(ball11);
            redballs.push(ball12);
            redballs.push(ball13);
            redballs.push(ball14);
            redballs.push(ball15);

            World.add(engine.world, [blueball, orangeball, greenball, yellowball, pinkball, blackball, ball1, ball2, ball3, ball4, ball5, ball6, ball7, ball8, ball9, ball10, ball11, ball12, ball13, ball14, ball15]);
        }
        //level 3//////////////////////////////////////////////////////
        if(level === 3){
            var blueball = Bodies.circle(random(350, 450), random(200, 400), this.BallSize, {restitution:1,friction:.2, value: "blueball", originalposition:{x:this.X+this.W/2, y:this.Y+this.H/2}, velocity: { x: 0, y: 0 }});
        
            var orangeball = Bodies.circle(random(150, 250), random(200, 400), this.BallSize, {restitution:1,friction:.2, value: "orangeball", originalposition:{x:this.X+this.W/5, y:this.Y+this.H/2}, velocity: { x: 0, y: 0 }});

            var greenball = Bodies.circle(random(150, 250), random(200, 400), this.BallSize, {restitution:1,friction:.2, value: "greenball", originalposition:{x:this.X+this.W/5, y:this.Y+this.H/3-this.BallSize}, velocity: { x: 0, y: 0 }});

            var yellowball = Bodies.circle(random(150, 250), random(200, 400), this.BallSize, {restitution:1,friction:.2, value: "yellowball", originalposition:{x:this.X+this.W/5, y:this.Y+this.H/1.5-this.BallSize}, velocity: { x: 0, y: 0 }});

            var pinkball = Bodies.circle(random(500, 600), random(200, 400), this.BallSize,{restitution:1,friction:.2, value: "pinkball", originalposition:{x:this.X+this.W-this.W/4-this.BallSize-2, y:this.Y+this.H/2}, velocity: { x: 0, y: 0 }});

            var blackball = Bodies.circle(random(600, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2, value: "blackball", originalposition:{x:this.X+this.W-this.W/10+this.BallSize, y:this.Y+this.H/2}, velocity: { x: 0, y: 0 }});

            colouredballs.push(blueball);
            colouredballs.push(orangeball);
            colouredballs.push(greenball);
            colouredballs.push(yellowball);
            colouredballs.push(pinkball);
            colouredballs.push(blackball);


            //red balls

            //first row
            var ball1 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize,{restitution:1,friction:.2});

            var ball2 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball3 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball4 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball5 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball6 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball7 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball8 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball9 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball10 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball11 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball12 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball13 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball14 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball15 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            redballs.push(ball1);   
            redballs.push(ball2);
            redballs.push(ball3);
            redballs.push(ball4);
            redballs.push(ball5);
            redballs.push(ball6);
            redballs.push(ball7);
            redballs.push(ball8);
            redballs.push(ball9);
            redballs.push(ball10);
            redballs.push(ball11);
            redballs.push(ball12);
            redballs.push(ball13);
            redballs.push(ball14);
            redballs.push(ball15);

            World.add(engine.world, [blueball, orangeball, greenball, yellowball, pinkball, blackball, ball1, ball2, ball3, ball4, ball5, ball6, ball7, ball8, ball9, ball10, ball11, ball12, ball13, ball14, ball15]);
        }
        //level 2////////////////////////////////////////////////////
        if(level === 2){
            var blueball = Bodies.circle(this.X+this.W/2, this.Y+this.H/2, this.BallSize, {restitution:1,friction:.2, value: "blueball", originalposition:{x:this.X+this.W/2, y:this.Y+this.H/2}, velocity: { x: 0, y: 0 }});
        
            var orangeball = Bodies.circle(this.X+this.W/5, this.Y+this.H/2, this.BallSize, {restitution:1,friction:.2, value: "orangeball", originalposition:{x:this.X+this.W/5, y:this.Y+this.H/2}, velocity: { x: 0, y: 0 }});

            var greenball = Bodies.circle(this.X+this.W/5, this.Y+this.H/3-this.BallSize, this.BallSize, {restitution:1,friction:.2, value: "greenball", originalposition:{x:this.X+this.W/5, y:this.Y+this.H/3-this.BallSize}, velocity: { x: 0, y: 0 }});

            var yellowball = Bodies.circle(this.X+this.W/5, this.Y+this.H/1.5-this.BallSize, this.BallSize, {restitution:1,friction:.2, value: "yellowball", originalposition:{x:this.X+this.W/5, y:this.Y+this.H/1.5-this.BallSize}, velocity: { x: 0, y: 0 }});

            var pinkball = Bodies.circle(this.X+this.W-this.W/4-this.BallSize-2, this.Y+this.H/2, this.BallSize, {restitution:1,friction:.2, value: "pinkball", originalposition:{x:this.X+this.W-this.W/4-this.BallSize-2, y:this.Y+this.H/2}, velocity: { x: 0, y: 0 }});

            var blackball = Bodies.circle(this.X+this.W-this.W/10+this.BallSize, this.Y+this.H/2, this.BallSize, {restitution:1,friction:.2, value: "blackball", originalposition:{x:this.X+this.W-this.W/10+this.BallSize, y:this.Y+this.H/2}, velocity: { x: 0, y: 0 }});

            colouredballs.push(blueball);
            colouredballs.push(orangeball);
            colouredballs.push(greenball);
            colouredballs.push(yellowball);
            colouredballs.push(pinkball);
            colouredballs.push(blackball);


            //red balls

            //first row
            var ball1 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize,{restitution:1,friction:.2});

            var ball2 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball3 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball4 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball5 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball6 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball7 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball8 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball9 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball10 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball11 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball12 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball13 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball14 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            var ball15 = Bodies.circle(random(500, 650), random(200, 400), this.BallSize, {restitution:1,friction:.2});

            redballs.push(ball1);   
            redballs.push(ball2);
            redballs.push(ball3);
            redballs.push(ball4);
            redballs.push(ball5);
            redballs.push(ball6);
            redballs.push(ball7);
            redballs.push(ball8);
            redballs.push(ball9);
            redballs.push(ball10);
            redballs.push(ball11);
            redballs.push(ball12);
            redballs.push(ball13);
            redballs.push(ball14);
            redballs.push(ball15);

            World.add(engine.world, [blueball, orangeball, greenball, yellowball, pinkball, blackball, ball1, ball2, ball3, ball4, ball5, ball6, ball7, ball8, ball9, ball10, ball11, ball12, ball13, ball14, ball15]);
        }
        
        //level 1//////////////////////////////////////////////////
        if(level === 1){
            var blueball = Bodies.circle(this.X+this.W/2, this.Y+this.H/2, this.BallSize, {restitution:1,friction:.2, value: "blueball", originalposition:{x:this.X+this.W/2, y:this.Y+this.H/2}, velocity: { x: 0, y: 0 }});
        
            var orangeball = Bodies.circle(this.X+this.W/5, this.Y+this.H/2, this.BallSize, {restitution:1,friction:.2, value: "orangeball", originalposition:{x:this.X+this.W/5, y:this.Y+this.H/2}, velocity: { x: 0, y: 0 }});

            var greenball = Bodies.circle(this.X+this.W/5, this.Y+this.H/3-this.BallSize, this.BallSize, {restitution:1,friction:.2, value: "greenball", originalposition:{x:this.X+this.W/5, y:this.Y+this.H/3-this.BallSize}, velocity: { x: 0, y: 0 }});

            var yellowball = Bodies.circle(this.X+this.W/5, this.Y+this.H/1.5-this.BallSize, this.BallSize, {restitution:1,friction:.2, value: "yellowball", originalposition:{x:this.X+this.W/5, y:this.Y+this.H/1.5-this.BallSize}, velocity: { x: 0, y: 0 }});

            var pinkball = Bodies.circle(this.X+this.W-this.W/4-this.BallSize-2, this.Y+this.H/2, this.BallSize, {restitution:1,friction:.2, value: "pinkball", originalposition:{x:this.X+this.W-this.W/4-this.BallSize-2, y:this.Y+this.H/2}, velocity: { x: 0, y: 0 }});

            var blackball = Bodies.circle(this.X+this.W-this.W/10+this.BallSize, this.Y+this.H/2, this.BallSize, {restitution:1,friction:.2, value: "blackball", originalposition:{x:this.X+this.W-this.W/10+this.BallSize, y:this.Y+this.H/2}, velocity: { x: 0, y: 0 }});

            colouredballs.push(blueball);
            colouredballs.push(orangeball);
            colouredballs.push(greenball);
            colouredballs.push(yellowball);
            colouredballs.push(pinkball);
            colouredballs.push(blackball);


            //red balls


            var ball1 = Bodies.circle(this.X+this.W-this.W/4-2, this.Y+this.H/2, this.BallSize,{restitution:1,friction:.2});

            var ball2 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize, this.Y+this.H/2+this.BallSize/2, this.BallSize, {restitution:1,friction:.2});

            var ball3 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize, this.Y+this.H/2-this.BallSize/2, this.BallSize, {restitution:1,friction:.2});

            var ball4 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*3+1, this.Y+this.H/2-this.BallSize*2, this.BallSize, {restitution:1,friction:.2});

            var ball5 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*3+1, this.Y+this.H/2+this.BallSize/4, this.BallSize, {restitution:1,friction:.2});

            var ball6 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*3+1, this.Y+this.H/2+this.BallSize*2, this.BallSize, {restitution:1,friction:.2});

            var ball7 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*5, this.Y+this.H/2+this.BallSize*3, this.BallSize, {restitution:1,friction:.2});

            var ball8 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*5, this.Y+this.H/2+this.BallSize, this.BallSize, {restitution:1,friction:.2});

            var ball9 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*5, this.Y+this.H/2-this.BallSize, this.BallSize, {restitution:1,friction:.2});

            var ball10 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*5, this.Y+this.H/2-this.BallSize*3, this.BallSize, {restitution:1,friction:.2});

            var ball11 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*7, this.Y+this.H/2+this.BallSize*4, this.BallSize, {restitution:1,friction:.2});

            var ball12 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*7, this.Y+this.H/2+this.BallSize*2, this.BallSize, {restitution:1,friction:.2});

            var ball13 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*7, this.Y+this.H/2, this.BallSize, {restitution:1,friction:.2});

            var ball14 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*7, this.Y+this.H/2-this.BallSize*2, this.BallSize, {restitution:1,friction:.2});

            var ball15 = Bodies.circle(this.X+this.W-this.W/4+this.BallSize*7, this.Y+this.H/2-this.BallSize*4, this.BallSize, {restitution:1,friction:.2});

            redballs.push(ball1);   
            redballs.push(ball2);
            redballs.push(ball3);
            redballs.push(ball4);
            redballs.push(ball5);
            redballs.push(ball6);
            redballs.push(ball7);
            redballs.push(ball8);
            redballs.push(ball9);
            redballs.push(ball10);
            redballs.push(ball11);
            redballs.push(ball12);
            redballs.push(ball13);
            redballs.push(ball14);
            redballs.push(ball15);

            World.add(engine.world, [blueball, orangeball, greenball, yellowball, pinkball, blackball, ball1, ball2, ball3, ball4, ball5, ball6, ball7, ball8, ball9, ball10, ball11, ball12, ball13, ball14, ball15]);
        }
        
    }
    drawBalls(){
        //draw coloured balls
        for(var i=0; i<colouredballs.length;i++){
            if(colouredballs[i].value === "blueball"){
                fill(0, 0, 255);
            }
            else if(colouredballs[i].value === "orangeball"){
                fill(210, 125, 45);
            }
            else if(colouredballs[i].value === "greenball"){
                fill(9, 121, 105);
            }
            else if(colouredballs[i].value === "yellowball"){
                fill(255, 234, 0);
            }
            else if(colouredballs[i].value === "pinkball"){
                fill(248, 200, 220);
            }
            else if(colouredballs[i].value === "blackball"){
                fill(0);
            }
            drawVertices(colouredballs[i].vertices);
        }
        fill(255,0,0);
        for(var i=0; i<redballs.length;i++){
            drawVertices(redballs[i].vertices);
        }
        
        
        
    }
    setupCueball(){
        if (mouseX >100 && mouseX < 700){
            cueball = Bodies.circle(mouseX, mouseY, this.BallSize, {restitution:1,friction:.2});
           
            World.add(engine.world, [cueball]);
        }
        else{
            cueball = Bodies.circle(100000, 100000, this.BallSize, {restitution:1,friction:.2});
            World.add(engine.world, [cueball]);
        }
            
    }
    drawCueball(){
        fill(255);
        drawVertices(cueball.vertices);

    }
    checkCollisionWithWalls(cueball, walls) {
      for (let i = 0; i < walls.length; i++) {
        if (myTable.collidesWithWall(cueball, walls[i])) {
            console.log("Cueball - Cushion");
        }
      }
    }
    checkCollisionWithColouredBalls(cueball, colouredballs) {
      for (let i = 0; i < colouredballs.length; i++) {
        if (myTable.collidesWithBall(cueball, colouredballs[i])) {
        
            console.log("Cueball - Coloured Ball");
            if(level == 4){
                Body.setPosition(colouredballs[i], colouredballs[i].randomposition);
            }
            
        }
      }
    }
    checkCollisionWithRedBalls(cueball, redballs) {
      for (let i = 0; i < redballs.length; i++) {
        if (myTable.collidesWithBall(cueball, redballs[i])) {
            console.log("Cueball - Red Ball");
        }
      }
    }
    collidesWithWall(ball, wall) {
        var ballBounds = ball.bounds;
        var wallBounds = wall.bounds;

        return (
            ballBounds.min.x < wallBounds.max.x &&
            ballBounds.max.x > wallBounds.min.x &&
            ballBounds.min.y < wallBounds.max.y &&
            ballBounds.max.y > wallBounds.min.y
        );
    }
    collidesWithBall(ball1, ball2) {
        var ball1Bounds = ball1.bounds;
        var ball2Bounds = ball2.bounds;

        return (
            ball1Bounds.min.x < ball2Bounds.max.x &&
            ball1Bounds.max.x > ball2Bounds.min.x &&
            ball1Bounds.min.y < ball2Bounds.max.y &&
            ball1Bounds.max.y > ball2Bounds.min.y
        );
    }
    checkCollisionWithHoles(ball) {
        let shouldRemove = false;

        for (let i = 0; i < holes.length; i++) {
            const holeVertices = holes[i].vertices;

           
            if (pointInPolygon(ball.position.x, ball.position.y, holeVertices)) {
                shouldRemove = true;
                break; // No need to check other holes once collision is detected
            }
        }

        // Check if the ball should be removed
        if (shouldRemove) {
            // Mark the ball for removal
            ball.remove = true;
            return true;
        }

        return false;
    }
    
    removeMarkedBalls() {
        // Remove balls marked for removal
        
        redballs = redballs.filter(ball => !ball.remove);
        
    }
    
    CheckIsCueballMoving(){
        var cueballVelocity = cueball.velocity;
        return cueballVelocity.x !== 0 || cueballVelocity.y !== 0;
    }
    
    applyForceToCueBall() {
        var maxForce = 0.003;

        var distance = dist(mouseX, mouseY, cueball.position.x, cueball.position.y);

        var forceMagnitude = map(distance, 0, 600, 0, maxForce);

        var angle = atan2(mouseY - cueball.position.y, mouseX - cueball.position.x);

        var forceX = cos(angle) * forceMagnitude;
        var forceY = sin(angle) * forceMagnitude;
        
        // Check if the cueball is stationary before applying forces
        if (!isCueballMoving) {
            // Apply the force to the cueball
            Body.applyForce(cueball, cueball.position, { x: forceX, y: forceY });
            // Set cueballIsMoving to true after applying forces
            isCueballMoving = true;
            
        } else {
            
            if (cueball.speed < 0.01) {
                isCueballMoving = false;
                Body.applyForce(cueball, cueball.position, { x: forceX, y: forceY });
                isCueballMoving = true;
            }
        }
    }
}
function keyTyped(){
    if (key === 'b'){
        if (cueball_counter <1 && select_checker === 1){
            cueball_counter = 1;
            myTable.setupCueball();
            myTable.drawCueballS
            
        }
    }
    


}

//apply force to the cue ball
function mousePressed(){
    myTable.applyForceToCueBall();
    
}
function mouseReleased(){
    
}
function pointInPolygon(x, y, vertices) {
    var oddNodes = false;
    var j = vertices.length - 1;

    for (var i = 0; i < vertices.length; i++) {
        if ((vertices[i].y < y && vertices[j].y >= y || vertices[j].y < y && vertices[i].y >= y) &&
            (vertices[i].x <= x || vertices[j].x <= x)) {
            oddNodes ^= (vertices[i].x + (y - vertices[i].y) / (vertices[j].y - vertices[i].y) * (vertices[j].x - vertices[i].x) < x);
        }

        j = i;
    }

    return oddNodes;
}

function drawVertices(vertices) {
    beginShape();
    for(var i = 0; i < vertices.length; i++){
        vertex(vertices[i].x, vertices[i].y);
    }
    endShape(CLOSE);
}