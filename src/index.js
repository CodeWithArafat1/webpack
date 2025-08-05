import { ABC } from "./test";
// import "../styles/style.css";
import '../styles/new.scss'

// const { ABC } = require("./test");

function fn() {
  console.log("I am working...");
}

fn();

console.log(ABC);

class X {
  a = 10;
  ABC() {
    console.log(a);
  }
}

let a = new X();

a.ABC();
