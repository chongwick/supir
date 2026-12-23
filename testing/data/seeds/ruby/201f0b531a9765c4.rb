    %w[n N v V s S i I l L q Q s! S! i! I! l! l!].each {|fmt|
      str = [1].pack(fmt)
      assert_equal([1,nil], str.unpack("#{fmt}2"))
    }
