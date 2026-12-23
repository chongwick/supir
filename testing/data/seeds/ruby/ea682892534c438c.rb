  class C
    def ===(o)
      true
    end
  end
  begin
    begin
      raise
    rescue C.new
    end
  rescue TypeError
    :ok
  end
