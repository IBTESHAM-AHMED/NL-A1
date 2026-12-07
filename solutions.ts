export function multiplyValue (value:number, multiplier?:number) {
    if(multiplier===undefined)
        return value*2;
    return value*multiplier;
};

export function processInput (value :string|number|boolean){
    if (typeof value==="string") {
        
        return value.trim().toLowerCase();
    } else if(typeof value==="number") {
        return value*10;
    }else if(typeof value==="boolean"){
        //return "Active" if true, or "Inactive" if false.
        if (value===true){
            return value="Active"
        }else{
            return value = "Inactive"
        }
    }
}