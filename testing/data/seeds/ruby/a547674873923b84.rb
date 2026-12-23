    begin
      raise "this must be handled"
      assert(false)
    rescue
      assert(true)
    end
