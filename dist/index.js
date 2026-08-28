"use strict";
class User {
    constructor(email, name) {
        this._courseCount = 1;
        this.city = "";
        this.email = email;
        this.name = name;
    }
    get getAppleEmail() {
        return `apple${this.email}`;
    }
    set courseCount(courseNum) {
    }
}
class subUser extends User {
    constructor() {
        super(...arguments);
        this.isFamily = true;
    }
}
const hitesh = new User("vic@gmail", "victor");
hitesh.city = "Lagos";
