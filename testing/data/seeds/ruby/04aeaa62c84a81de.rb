    bug8735 = '[ruby-core:56383] [Bug #8735]'

    obj = Object.new
    def obj.each
      yield
      yield 1, 2
    end

    assert_equal(obj.to_enum.zip(obj.to_enum), obj.to_enum.lazy.zip(obj.to_enum).force, bug8735)
