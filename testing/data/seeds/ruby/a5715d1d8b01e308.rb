    obj = Object.new
    def obj.test
      x = nil
      return until x unless x
    end
    assert_nil obj.test
