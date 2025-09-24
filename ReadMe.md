***
# p5.js Physics Snooker

This project is a web-based snooker game built using **p5.js** for visuals and the **Matter.js** physics engine for realistic ball interactions. The game offers multiple modes and unique gameplay mechanics that challenge the player.

***
## Features ✨

* **Realistic Physics**: The snooker table is built with bouncy cushions (rectangles) and six holes, all simulated using the Matter.js physics engine.
* **Multiple Game Modes**: Players can choose from four different modes before starting:
    * **Standard Mode**: A classic game with no gimmicks.
    * **Random Reds**: Red balls are placed in random positions.
    * **Full Random**: Both red and coloured balls are placed randomly.
    * **Extension Mode**: A challenging mode with unique obstacles and gameplay twists.
* **Intuitive Controls**:
    * Press the **"b" key** to place the cue ball at your cursor's position.
    * **Aim** by moving your cursor.
    * **Click the mouse** to shoot the cue ball towards the cursor.
    * The **shot power** is determined by the distance between the cue ball and the cursor—the further away, the faster the shot.
* **Game Rules & Logic**:
    * Red balls are removed from the table when potted.
    * Coloured balls return to their original positions after being potted.
    * If the cue ball is potted, it is returned to the player to be placed on the table again.
* **Collision Feedback**: The browser console provides real-time feedback, notifying the player of collisions (e.g., "cueball-colouredball") and when multiple coloured balls are potted consecutively.
* **Unique Extension Mode**:
    * **Obstacles**: Triangles and circles are placed near the holes to increase the difficulty.
    * **Teleporting Balls**: When the cue ball collides with a coloured ball, the coloured ball will randomly teleport to a new position on the table, creating a chaotic and unpredictable challenge.

***
## How to Run 🏃

1.  Open the `index.html` file in a modern web browser (like Chrome or Firefox).
2.  The game will load, and you can start playing.

***
## Dependencies 📦

This project relies on the following external JavaScript libraries:

* **p5.js**: A JavaScript library for creative coding.
    * `p5.min.js` (core)
    * `p5.sound.min.js` (audio processing)
* **Matter.js**: A 2D rigid body physics engine for the web.