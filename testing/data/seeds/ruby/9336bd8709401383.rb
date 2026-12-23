  begin
    Thread.new{
      raise "ok"
    }.join
  rescue => e
    e
  end
