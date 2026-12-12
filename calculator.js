
            let number = "";
            let createStr = "";
            let resultElement = document.querySelector(".js-showResult");
            
           let count = 0;
            function createString(num){
                console.log(typeof createStr);
                if(num === '+' || num ==='-' || num === '/' || num === '*' ){
                    if(createStr.at(-1) === '-' ||createStr.at(-1) === '/'|| createStr.at(-1) === '+' || createStr.at(-1) === '*'){
                       createStr = createStr.slice(0, -1);
                    } else if(createStr.length === 0 || createStr.at(-1) === '(' ){
                        num = ''; 
                    }
                }else if(num === '*('){
                      if(createStr.at(-1) === '-' ||createStr.at(-1) === '/'|| createStr.at(-1) === '+' || createStr.at(-1) === '*'|| createStr.length === 0){
                        num = '(';
                    } else if(count % 2 !== 0){
                        num = ')';
                    }
                    count++;
                 } 
                 
                if (num.trim() !== "" && Number.isFinite(Number(num))) {
                    if (createStr.at(-1) === ")") {
                        num = "*" + num;
                    }
                }
                                    
            
                
                 createStr = createStr + num;
                 resultElement.innerHTML = `${createStr}`;
                
                
               
    }
    let recent =  [];
        function resultFun(){
            createStr = eval(createStr);  
            resultElement.innerHTML = `${createStr}`;
            createStr = `${createStr}`;   
            console.log(createStr);
            count = 0;
            }
        function resetFun(){
             createStr = "";
             resultElement.innerHTML = `0`;
        }
         function popFun(){
            
             createStr = createStr.slice(0, -1);
            resultElement.innerHTML = createStr;
            
        }
       
        function negativeFun(){
            if(createStr.length === 0){
                createStr += '(-'
                resultElement.innerHTML = `${createStr}`;
                count++;
                return;
            }
            createStr = '-(' + createStr + ')'
            resultElement.innerHTML = `${createStr}`; 
        }