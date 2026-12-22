const styles={
 naturel:{title:'Jardin naturel',image:'/photos/jardin3.jpg',alt:'Jardin naturel arboré',desc:'Des massifs souples et des cheminements discrets.'},
 mineral:{title:'Cour contemporaine',image:'/photos/jardin2.jpg',alt:'Cour minérale avec arbre',desc:'Des lignes sobres, des matériaux minéraux et quelques plantations structurantes.'},
 structure:{title:'Jardin structuré',image:'/photos/plantations.jpg',alt:'Jardin aux allées et topiaires',desc:'Des axes lisibles, des bordures régulières et des perspectives.'}
};
const light={soleil:'Prévoir une sélection adaptée au soleil et aux périodes sèches.', 'mi-ombre':'Associer les végétaux selon les heures de lumière disponibles.',ombre:'Observer la lumière indirecte et privilégier des végétaux adaptés à l’ombre.'};
const styleField=document.querySelector('#garden-style'),lightField=document.querySelector('#garden-light');
function updateGarden(){
 const s=styles[styleField.value],img=document.querySelector('#garden-preview');
 img.src=s.image;img.alt=s.alt;document.querySelector('#garden-result-title').textContent=s.title;
 document.querySelector('#garden-result').textContent=s.desc+' '+light[lightField.value];
}
styleField.addEventListener('change',updateGarden);lightField.addEventListener('change',updateGarden);updateGarden();
document.querySelector('.garden-planner a').addEventListener('click',()=>{const field=document.querySelector('.garden-contact textarea');if(!field.value)field.value=styles[styleField.value].title+' · Exposition '+lightField.options[lightField.selectedIndex].textContent+'. '});
