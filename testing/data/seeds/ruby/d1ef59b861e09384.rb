  def baz(x); x; end
  def bar(...); baz(...); end
  def foo(...); bar(...); end
  foo("ok")
