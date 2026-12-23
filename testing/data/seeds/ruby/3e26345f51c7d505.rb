  class C
    def method_missing(...) = :ok
    def foo(...) = xyzzy(...)
  end

  C.new.foo
