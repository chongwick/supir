  def m a; end
  begin
    m
  rescue => e
    e.message
  end
