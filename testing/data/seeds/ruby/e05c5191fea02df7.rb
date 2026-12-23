  class C
    def foo(...) = :ok
    def bar(...) = __send__(:foo, ...)
  end

  C.new.bar
