    x = 1
    proc do |y|
      assert_equal([:x, :y], local_variables.sort)
    end.call
    x
