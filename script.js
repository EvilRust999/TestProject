const btn = document.querySelector(".btn-attack");
const hpCount = document.querySelector(".count");
const nameMonster = document.querySelector(".name-monster");
const screen = document.querySelector(".window");

let dmg = 1;
let hp = 10;

class Monster{
    constructor(name, hp){
        this.name = name;
        this.hp = hp;
};
  takeDamage(Damage){
    this.hp -= Damage;
    if(this.hp <= 0){
        this.hp = 0;
        alert(`${this.name} monster defeat!`);
    }
  }  
}

const Skillet = new Monster("Skillet", hp);

nameMonster.textContent = Skillet.name;
hpCount.textContent = Skillet.hp;

btn.addEventListener("click", ()=>{
    if(Skillet.hp > 0){
        Skillet.takeDamage(dmg);
        hpCount.textContent = Skillet.hp;
        const hitDamage = document.createElement("span");
        hitDamage.textContent = dmg;
        hitDamage.classList.add("damage-text");
        screen.appendChild(hitDamage);
        setTimeout(() => {
    hitDamage.classList.add("anim");
}, 10);
        setTimeout(()=>{
            hitDamage.remove();
        }, 500);
    }; 
});