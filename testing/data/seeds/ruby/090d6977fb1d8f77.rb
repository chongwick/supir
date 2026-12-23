    assert_raise(LoadError) do
      eval('autoload_relative :TestConst, "test.rb"')
    end
