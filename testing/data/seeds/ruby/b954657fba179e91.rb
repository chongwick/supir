  def ccall = "".byteslice(nil, nil)
  begin
    ccall
  rescue => e
    e.class
  end
