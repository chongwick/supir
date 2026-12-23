      assert_raise(ArgumentError) { "".force_encoding("Shift_JIS-DoCoMo") }
      assert_raise(ArgumentError) { "".force_encoding("Shift_JIS-KDDI") }
      assert_raise(ArgumentError) { "".force_encoding("Shift_JIS-SoftBank") }
