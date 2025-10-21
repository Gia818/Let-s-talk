class Counter {
    constructor(start) {
        this.count = start;
    }

    increase() {
        this.count++;
        console.log(this.count);
    }

    static reset() {
        console.log("重置所有计数器");
    }
}

const c1 = new Counter(0);
c1.increase(); // 1
c1.increase(); // 2

Counter.reset(); // ?