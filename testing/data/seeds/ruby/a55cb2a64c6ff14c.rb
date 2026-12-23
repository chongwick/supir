  def bar(x); yield; end
  def foo(...); bar(...); end
  foo(1) { "ok" }
