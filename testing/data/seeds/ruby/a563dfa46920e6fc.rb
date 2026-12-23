  def m
    yield
  end

  m{
    begin
    ensure
      break :ok
    end
  }
