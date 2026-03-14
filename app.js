
const kucingku =['cumil',
     'chiki',
     'jule',
      'ucup',
      'cumi cumi',
      'chindo',
      'skuaq',
      'dina',
      'sapi',
      'china',
      'cimit',
      'cunil',
      'cindi',
      'didin',
    ];
console.log(kucingku.length)
const teks ='aku mempunyai banyak kucing yaitu sebanyak '+ kucingku.length +' ekor';
console.log (teks);
const userName = 'ciko'
const istaken = kucingku.includes(userName);
if (istaken) {
    console.log('nama kucing udah ada');  
} else {
    console.log('nama kucing tidak terdaftar');
}
console.log(kucingku[2]);
const tekskucing ='kucing kesayanganku adalah '+ kucingku[2]+' karena sangat manja sekali denganku ';
console.log(tekskucing);