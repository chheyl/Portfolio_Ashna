new Typed(".typing",{
strings:[
"Frontend Developer",
"Full Stack Developer",
"UI/UX Enthusiast"
],
typeSpeed:70,
backSpeed:50,
loop:true
});

particlesJS("particles-js",{
particles:{
number:{value:80},
color:{value:"#38bdf8"},
shape:{type:"circle"},
opacity:{value:0.5},
size:{value:3},
move:{enable:true,speed:2}
}
});

ScrollReveal().reveal(
'.home-content,.home-img,.skill-box,.project-card,.about-card',
{
distance:'60px',
duration:1500,
origin:'bottom',
interval:100
}
);