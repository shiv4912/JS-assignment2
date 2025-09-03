function Triangle_Check(A, B, C) {
    if (A + B + C !== 180) {
        return "Invalid triangle";
    }

    if (A > 90 || B > 90 || C > 90) {
        return "Obtuse";
    } else if (A === 90 || B === 90 || C === 90) {
        return "Right";
    } else {
        return "Acute";
    }
}

console.log(Triangle_Check(60, 60, 60)); 
console.log(Triangle_Check(90, 45, 45)); 
console.log(Triangle_Check(120, 30, 30)); 
