  def m; end
  begin
    m(1)
  rescue => e
    e.message
  end
