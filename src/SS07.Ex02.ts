function showMessage<T extends boolean>(flag: T): void {
    if (flag) {
        console.log("Xin chào");
    } else {
        console.log("Tạm biệt");
    }
}


showMessage(true);   
showMessage(false);  
