gsap.to('.container2 .word span',{
    color:'white',
    transform:'translateX(-25px)',
    stagger:{
        from:'random',
        amount:1
    },
    scrollTrigger:{
        trigger:'.container2',
        scroller:'body',
        scrub:3,
        end:'top 10%',
        start:'top 60%'
    }
})