function f0(x) { try { } catch (e) {}}
function f1(x) { try { } catch (e) {}}
function f2(x) { try { } catch (e) {}}
function f3(x) { try { } catch (e) {}}

var object = { a: "", b: false, c: {}};
object.f = function(x) { return this; }


function test(x) {
  f0(x);
  f1(x);
  f2(x);
  f3(x);
  x.a.b == "";
  object.f("A").b = true;
  object.f("B").a = "";
  object.f("C").c.display = "A";
  object.f("D").c.display = "A";
}

var x = {a: {b: "" }};
for (var i = 0; i < 20000; i++) test(x);
