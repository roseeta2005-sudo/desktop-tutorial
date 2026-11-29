let students=[];

function getStudentByID(std_id){
    for (let i=0; i<students.length; i++){
        if(students[i].stid == std_id){
            return students[i];
        }
    }
    return -1;
}

function addStudent(new_std) {
    students.push(new_std);
}

function getAllStudents() {
    return students;
}

function delStudentByID() {
    const index = students.findIndex(students.stid == std_id);
    if (index != -1) {
        students.splice(index, 1);
        return true;
    }
    return false;
}