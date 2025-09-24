// Write custom JavaScript here.
// You may ignore this file and delete if if JavaScript is not required for your challenge.
let timeId = null

function showToast(duration = 7000) {
  if (timeId) {
    clearTimeout(timeId)
    timeId = null
  }

  const toast = document.getElementById('toast')

  toast.classList.remove('-top-25', 'opacity-0')
  toast.classList.add('top-5', 'opacity-100')

  // Automatically hide the toast after the duration
  timeId = setTimeout(() => {
    toast.classList.remove('top-5', 'opacity-100')
    toast.classList.add('-top-25', 'opacity-0')
    timeId = null
  }, duration)
}

function initToast() {
  const toast = document.getElementById('toast')
  toast.classList.add('fixed', 'left-0', 'right-0', '-top-25', 'opacity-0', 'transition-all', 'duration-500', 'ease')
}

// initToast()

// window.onload = () => showToast(3000)
