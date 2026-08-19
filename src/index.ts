class User {
    private _courseCount = 1
    email: string
    name: string
    city: string = ""
    constructor(email: string, name: string){
        this.email = email;
        this.name = name
    }



    get getAppleEmail(): string{
        return `apple${this.email}`
    }


    set courseCount(courseNum) {

    }


}

class subUser extends User {
    isFamily: boolean = true
}

const hitesh = new User("vic@gmail", "victor");
hitesh.city = "Lagos"


