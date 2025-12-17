function vowelCount(str){
    let v = {a:0, e:0, i:0, o:0, u:0};

    for(let c of str.toLowerCase()){
        if(v[c] != undefined) v[c]++;
    }
    console.log(v);
}

vowelCount("Le Tour de France");