  def foo(obj)
    obj.clone
  end

  foo(Object.new)
  foo(Object.new)
