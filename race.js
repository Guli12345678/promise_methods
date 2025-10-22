const p1 = new Promise((resolve, reject) =>
  setTimeout(() => {
    resolve("Promise 1");
  }, 2000)
);


const p2 = new Promise((resolve, reject) =>
  setTimeout(() => {
    resolve("Promise 2");
  }, 1000)
);
// Promise.race([p1, p2]).then((value)=>console.log(value)).catch((err)=>console.log(err))

function MyRace(arr) {
  return new Promise((resolve, reject) => {
    for (const p of arr) {
      p.then((value) => resolve(value)).catch(reject);
    }

  });
}

MyRace([p1, p2]).then((value) => console.log(value)).catch((err)=>console.log(err))
