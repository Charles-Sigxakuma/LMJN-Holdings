document.addEventListener('DOMContentLoaded', () => {

anime.timeline
({
      
    easing: 'easeOutExpo',
  });


  anime({
    targets: '.logo',  
    translateX: [-250, 0],
    duration: 100,    
    easing: 'easeOutExpo',
    delay:500, 
  });

  anime({
    targets: '.nav-item a',  
    translateY: [-50, 0],
    duration: 1500,    
    easing: 'easeOutExpo',
    delay:(e1, i) => {
      return 1500 + 100 * i;
    },

    
  opacity: [0,1],
  });

  anime({
    targets: 'p',  
    translateY: [50, 0],
    duration: 1500,    
    easing: 'easeOutExpo',
    delay:(e1, i) => {
      return 1000 + 100 * i;
    },

    
  opacity: [0,1],
  });


});