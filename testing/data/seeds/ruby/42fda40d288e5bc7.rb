  def baz(n); n; end
  def foo(...); bar = baz(...); lambda { lambda { bar } }; end
  foo("ok").call.call
