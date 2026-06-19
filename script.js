function fact(){

let n=document.getElementById("num").value;

let factorial=1;

for(let i=1;i<=n;i++)
{
    factorial*=i;
}

document.getElementById("result").innerHTML=
"Factorial = "+factorial;

}