export function generatePassword(length,uppercase,lowercase,numbers,symbols){
const Lowercase="abcdefghijklmnopqrstuvwxyz";
const Uppercase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const Numbers="0123456789";
const Symbols="!@#$%&._"
let char;
const selectedSets=[];
if(uppercase){
    char+=Uppercase;
    selectedSets.push(Uppercase);
}
 if(lowercase){
 char+=Lowercase;
    selectedSets.push(Lowercase);
}
if(numbers){
 char+=Numbers;
    selectedSets.push(Numbers);
}
if(symbols){
 char+=Symbols;
    selectedSets.push(Symbols);
}
if(length<selectedSets.length){
    alert(`minimum length should be:${selectedSets.length}` )
    return "";
}

let pass="";
for(const set of selectedSets){
    const index=Math.floor(Math.random()*set.length)
    pass+=set[index];
}
if(char.length===0){
    alert("Select at least one character type");
    return "";
}
for(let i=pass.length;i<length;i++){
  const index=Math.floor(Math.random()*char.length);
  pass+=char[index];
}
const arr=pass.split("");
for(let i=arr.length-1;i>0;i--){
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i],arr[j]]=[arr[j],arr[i]];
}
pass=arr.join("");
return pass;


}