console.groupCollapsed("Inside testing phase");
console.log("Running for 2nd time");
console.long("Running for 3rd time");
setTimeout(() => {
  console.log("waiting for 3 sec");
}, 3000);

console.log("Done with testing");