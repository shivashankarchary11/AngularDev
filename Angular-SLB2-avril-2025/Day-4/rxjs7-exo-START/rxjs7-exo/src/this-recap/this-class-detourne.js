export const pipo = {}; // to enforce a module

class User {

    constructor(name) {
        this.name = name;
    }

    logYourName() {
        console.log('THIS', this);
        console.log('NAME', this.name);
    }

}

const toto = new User('toto');
// console.log(toto);

// toto.logYourName();

const f2 = toto.logYourName;

// f2(); // Rule 4


// setTimeout(toto.logYourName.bind(toto), 1000);

// toto.logYourName.bind(toto)();

// f2.call(toto);
// f2.apply(toto );

