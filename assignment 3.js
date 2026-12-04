//part 1: Node internals:- (Essay):

//Question 1: 

//The Event loop is a mechanism that allows node.js to handle multiple operations without blocking the main thread that cheking if there are tasks waiting to be excuted
//and runs their callbacks when they are ready
//=========================================================================================================================================================================
//Question 2:

//Libuv is used to handle asynchronous operations that manages the event loop,thread pool, and operations like file system and file networking.
//=====================================================================================================================================================================
//Question 3:

//Node.js uses the event loop and libuv to handle asynchronous operations that operation takes time it can continue executing other code instead of waiting for it to finish
//and when operation completed its callbacks is executed.
//======================================================================================================================================================================
// Question 4:

//Event queue stores callbacks waiting to be executed, call stack executes the code line by line
//while event loop checks if the call stack is empty and moves callbacks from the queue to the call stack
//======================================================================================================================================================================
//Question 5:

//Its is a group of background threads used to handle certain time consuming operations like file system operations.
//======================================================================================================================================================================
//Question 6:

//blocking: stops the execution of other code until the operation finishes, while non blocking: allows node.js to continue 
//executing other code while waiting for the operation to finish
//=====================================================================================================================================================================