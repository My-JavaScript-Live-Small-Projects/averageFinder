function process(){let getValue = document.getElementById('input').value;
  getValue = getValue.split(' ');
  let length = getValue.length;
  let sum = 0;
  for(let key of getValue){sum = sum + Number(key);}
  let mean = sum/length;
  document.getElementById('display').innerHTML = mean;
}