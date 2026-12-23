  class Foo
    attr_reader :foo

    def try = foo(0, &nil)
  end

  Foo.new.try
