/* Configuration partagée : fond d'écran et icônes du dock (index + pages projets) */
/* Fond d'écran : laissez src vide pour le fond animé par défaut,
   ou mettez une image/vidéo (ex. "img/fond.mp4", "img/fond.jpg"). */
const WALLPAPER={src:"/img/live_WP.mp4"};
/* Icônes du dock : mettez le chemin d'un jpg/png dans "icon" (ex. "img/icons/cv.jpg").
   S'il est vide ou introuvable, l'emoji s'affiche à la place. */
const DOCK=[
 {id:"accueil",e:"🏠",n:"Accueil",icon:""},
 {id:"competences",e:"🧩",n:"Compétences",icon:""},
 {id:"projets",e:"📁",n:"Projets",icon:""},
 {id:"experiences",e:"💼",n:"Expériences",icon:""},
 {id:"cv",e:"📄",n:"CV",icon:""}
];
