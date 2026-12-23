    $test_equal_resize_a = Array.new(3, &:to_s)
    $test_equal_resize_b = $test_equal_resize_a.dup
    o = Object.new
    def o.==(o)
      $test_equal_resize_a.clear
      $test_equal_resize_b.clear
      true
    end
    $test_equal_resize_a[1] = o
    assert_equal($test_equal_resize_a, $test_equal_resize_b)
