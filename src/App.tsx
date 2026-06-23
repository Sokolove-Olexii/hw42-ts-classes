function App() {
  class Key {
    private signature: number;

    constructor() {
      this.signature = Math.random();
    }

    getSignature(): number {
      return this.signature;
    }
  }

  class Person {
    public name: string;
    private key: Key;

    constructor(name: string, key: Key) {
      this.name = name;
      this.key = key;
    }

    getKey(): Key {
      return this.key;
    }
  }

  abstract class House {
    public door: "open" | "close" = "close";
    public tenants: Person[] = [];
    public key: Key;

    constructor(key: Key) {
      this.key = key;
    }

    abstract openDoor(key: Key): void;

    comeIn(person: Person): void {
      if (this.door === "open") {
        this.tenants.push(person);
        console.log(`${person.name} зайшов(ла) в будинок.`);
      } else {
        console.log(`${person.name} не може увійти, двері закриті.`);
      }
    }
  }

  class MyHouse extends House {
    openDoor(key: Key): void {
      if (key.getSignature() === this.key.getSignature()) {
        this.door = "open";
        console.log("Ключ підійшов");
      } else {
        console.log("Ключ не підходить");
      }
    }
  }

  const myKey = new Key();

  const myHouse = new MyHouse(myKey);

  const owner = new Person("Олексій", myKey);

  myHouse.comeIn(owner);
  myHouse.openDoor(owner.getKey());
  myHouse.comeIn(owner);

  return (
    <div>
      <h1>Homework 42 TS Classes</h1>
    </div>
  );
}

export default App;
