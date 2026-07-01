export const calculateStrength=(password)=>{
let score=0;
if(password.length>=8) score++;
if(password.length>=12) score++;
if(/[a-z]/.test(password)) score++;
if(/[A-Z]/.test(password)) score++;
if(/\d/.test(password)) score++;
if(/[^A-za-z0-9]/.test(password)) score++;
if(score<=2){
    return {
        score,
        label:"weak",
        color:"bg-red-500"
    }
}
 else if(score<=4){
    return {
        score,
        label:"Medium",
        color:"bg-yellow-500"
    }}
  
    return {
        score,
        label:"strong",
        color:"bg-green-500"
    }
}
