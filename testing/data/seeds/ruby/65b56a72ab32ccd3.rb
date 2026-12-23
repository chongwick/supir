    h = {}
    def h.default(key)
      raise
    end
    h.shift.should == nil
