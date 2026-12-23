  def bar(x); x; end
  def foo(...); 1.times { return bar(...) }; end
  foo("ok")
