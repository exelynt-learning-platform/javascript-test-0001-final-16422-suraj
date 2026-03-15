let n = 5;

// Upper part
for (let i = 1; i <= n; i++) {
  let row = "";

  // left spaces
  for (let j = i; j < n; j++) {
    row += " ";
  }

  // first star
  row += "*";

  // middle spaces
  if (i > 1) {
    for (let j = 1; j <= 2 * i - 3; j++) {
      row += " ";
    }
    row += "*";
  }

  console.log(row);
}

// Lower part
for (let i = n - 1; i >= 1; i--) {
  let row = "";

  // left spaces
  for (let j = n; j > i; j--) {
    row += " ";
  }

  // first star
  row += "*";

  // middle spaces
  if (i > 1) {
    for (let j = 1; j <= 2 * i - 3; j++) {
      row += " ";
    }
    row += "*";
  }

  console.log(row);
}
