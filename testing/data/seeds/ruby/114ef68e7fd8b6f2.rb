  define_method(:foo) do
    1.tap { return :ok }
  end

  foo
