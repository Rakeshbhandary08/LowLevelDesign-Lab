class Counter {
  static #instance = null;

  static async getInstance() {
    if (!Counter.#instance) {
      Counter.#instance= new Promise(r => setTimeout(r({}), 100));   // simulate slow setup
    }
    return Counter.#instance;
  }
}

const [a, b] = await Promise.all([Counter.getInstance(), Counter.getInstance()]);
console.log(a === b);