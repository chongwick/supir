    def (obj = Object.new).to_str
      "0x10"
    end
    assert_equal(16, Integer(obj))
