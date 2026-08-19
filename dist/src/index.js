"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    email;
    name;
    city = "";
    constructor(email, name) {
        this.email = email;
        this.name = name;
    }
}
const hitesh = new User("vic@gmail", "victor");
hitesh.city = "Lagos";
//# sourceMappingURL=index.js.map