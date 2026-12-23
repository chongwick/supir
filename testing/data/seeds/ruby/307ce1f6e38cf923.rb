  1.times{
    begin
      a = 1
    ensure
      foo = nil
    end
  }
