    obj = Object.new
    def obj.inspect; "TEST"; end
    assert_equal("<TEST>", sprintf("<%p>", obj))
