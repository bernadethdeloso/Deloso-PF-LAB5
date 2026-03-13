const display = document.getElementById('display');
const startButton = document.getElementById('startButton');
const pauseButton = document.getElementById('pauseButton');
const stopButton = document.getElementById('stopButton');

let timerInterval;
let timeLeft = 60; // Initial time in seconds
let isRunning = false;

function updateDisplay() {
    if (timeLeft <= 0) {
        display.textContent = "Time's Up!"; // Show "Time's Up!" instead of 00:00
        stopTimerLogic(); // Call internal logic to stop, but don't reset immediately
        return; // Exit to prevent further display updates
    }

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    display.textContent = `0${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function startTimer() {
    // Only start if not already running and time is not finished
    if (!isRunning && timeLeft > 0) {
        isRunning = true;
        startButton.disabled = true;
        pauseButton.disabled = false;
        stopButton.disabled = false;

        timerInterval = setInterval(() => {
            timeLeft--;
            updateDisplay();
        }, 1000); // Update every 1 second
    } else if (timeLeft <= 0) {
        // If timer is at 00:00 ("Time's Up"), reset and then start
        resetTimer();
        startTimer();
    }
}

function pauseTimer() {
    if (isRunning) {
        isRunning = false;
        clearInterval(timerInterval);
        startButton.disabled = false; // Allow resuming by pressing start again
        pauseButton.disabled = true;
    }
}

// Internal function to stop the timer without resetting time or display
function stopTimerLogic() {
    clearInterval(timerInterval);
    isRunning = false;
    startButton.disabled = false;
    pauseButton.disabled = true;
    // Keep stopButton enabled so user can manually reset if "Time's Up!" is showing
    // stopButton.disabled = true; // Not disabling here to allow manual reset
}

// Public stop function that also resets the timer
function stopTimer() {
    stopTimerLogic(); // Stop the timer
    resetTimer(); // Reset time and display to initial state
    stopButton.disabled = true; // Disable stop button after a full reset
}

function resetTimer() {
    timeLeft = 60;
    updateDisplay(); // Show 00:60
}

// Event Listeners for buttons
startButton.addEventListener('click', startTimer);
pauseButton.addEventListener('click', pauseTimer);
stopButton.addEventListener('click', stopTimer);

// Initial setup
resetTimer(); // Set display to 00:60 initially
pauseButton.disabled = true; // Pause and Stop should be disabled initially
stopButton.disabled = true;