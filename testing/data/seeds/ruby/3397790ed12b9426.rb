  begin
    a = true
    r = Ractor.new do
      a
    end
    a = false
  rescue => e
    e.class
  end
