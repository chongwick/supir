  def bar(x); x; end
  def foo(...); x = nil; 1.times { x = bar(...) }; x; end
  foo("ok")
