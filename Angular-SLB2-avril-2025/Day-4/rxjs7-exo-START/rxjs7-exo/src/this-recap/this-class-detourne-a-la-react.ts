export const pipo = {}; // to enforce a module

// @ts-ignore
class User {
  name: string;

  logYourName = () => {
    console.log('THIS', this);
    console.log('NAME', this.name);
  };

  logYourName2 = function () {
    // @ts-ignore
    console.log('THIS', this);
    // @ts-ignore
    console.log('NAME', this.name);
  }.bind(this);

  constructor(name: string) {
    this.name = name;
  }

}

const toto = new User('toto');
toto.logYourName();

const f2 = toto.logYourName;
const f3 = toto.logYourName2;

// f2();
f3();
