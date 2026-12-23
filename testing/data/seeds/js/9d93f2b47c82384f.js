"use strict";

function for_const() {
  for (const x = 1;;) {
    if (x == 1) break;
  }
  for (const x = 1; x < 2;) {
    if (x == 1) break;
  }
  for (const x = 1;; 0) {
    if (x == 1) break;
  }
}

for_const();

function for_let() {
  for (let x;;) {
    if (!x) break;
  }
  for (let x; x < 2;) {
    if (!x) break;
  }
  for (let x = 1;; x++) {
    if (x == 2) break;
  }
}

for_let();

function for_var() {
  for (var x;;) {
    if (!x) break;
  }
  for (var x; x < 2;) {
    if (!x) break;
  }
  for (var x = 1;; x++) {
    if (x == 2) break;
  }
}

for_var();
