class A
  def foo(*b) = b
end

class B < A
  def foo(...)
    splat = [1,2,3]
    super(*splat, ...)
  end
end

B.new.foo(4)
