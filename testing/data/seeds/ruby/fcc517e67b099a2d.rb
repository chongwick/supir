    [:dup, :clone].each do |copy|
      [false, true].each do |freeze|
        m = /a/.match("a").public_send(copy)
        m.freeze if freeze
        $~ = m
        /b/ =~ "b"
        assert_equal("a", m[0], "#{copy}, freeze: #{freeze}")
        assert_equal("b", $&)
      end
    end
