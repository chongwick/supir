  begin
    a = []
    r = Ractor.new do
      a
    end
  rescue => e
    e.class
  end
