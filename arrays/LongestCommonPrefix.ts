// Time Complexity: O(n*m(m = characters))
const longestCommonPrefix = function(strs: string[]) {
    if (strs.length === 0) return "";
    let prefix: string = "";
    const firstElm: string = strs[0];
    for (let i=0; i < firstElm.length; i++) {
        let charMatch: boolean = true;
        for (let j=0; j < strs.length; j++) {
            if (firstElm[i] !== strs[j][i]){
                charMatch = false
                break;
            }
        };
        if (!charMatch) return prefix;
        prefix += firstElm[i];
    };
    return prefix;
};