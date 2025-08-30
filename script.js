const display = document.getElementById("display");

function insertToDisplay(data) {
  display.value += data;
}

function clean() {
  display.value = "";
}

function erase() {
  display.value = display.value.slice(0, -1);
}

function result() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "error";
  }
}
