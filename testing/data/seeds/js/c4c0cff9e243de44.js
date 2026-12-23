function dateL() {
  var date = new Date();
  return (date + true) == date.toString() + true;
}

function dateR() {
  var date = new Date();
  return (true + date) == true + date.toString();
}

function strL() {
  return (new String(1) + true) == "1true";
}

function strR() {
  return (true + new String(1)) == "true1";
}

assertTrue(dateL());
assertTrue(dateR());
assertTrue(strL());
assertTrue(strR());
