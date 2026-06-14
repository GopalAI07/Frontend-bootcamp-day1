function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

const handleScroll = throttle(function () {
  console.log("Scroll position:", window.scrollY);
}, 1000); 

window.addEventListener("scroll", handleScroll);