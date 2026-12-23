  def bar(a); a; end
  def foo(...); lambda { bar(...) }; end
  foo("ok").call
