  class Bug20997
    def foo(&) = self.class.name(&)

    new.foo
  end
