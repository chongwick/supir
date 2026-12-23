  begin
    a = 1
    Ractor.new do
      a = 2
    end
  rescue => e
    e.class
  end
