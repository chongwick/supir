    obj = Object.new
    obj.instance_variable_set(:@a, "a")
    ins = obj.inspect
    obj.freeze

    assert_equal(ins, obj.inspect)
