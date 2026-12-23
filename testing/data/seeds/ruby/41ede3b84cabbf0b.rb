    obj = Object.new
    def obj.ok
      eval("BEGIN {return :ok}")
    end
    assert_equal :ok, assert_nothing_raised(LocalJumpError) {obj.ok}
