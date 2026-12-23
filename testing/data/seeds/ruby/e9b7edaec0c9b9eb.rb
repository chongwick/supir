  begin
    raise
  rescue StandardError
    :ng
  rescue Exception
    :ok
  end
