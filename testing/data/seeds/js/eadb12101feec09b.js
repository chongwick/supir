var got_here = 0;

function make_sure_we_dont_get_here() {
  got_here = 1;
}

RegExp.prototype.exec = make_sure_we_dont_get_here;

var re = /foo/;

re.exec = make_sure_we_dont_get_here;

re("foo");

assertEquals(got_here, 0);
