  def m
    begin
      raise
    rescue
      return :ok
    end
    :ng
  end
  m
