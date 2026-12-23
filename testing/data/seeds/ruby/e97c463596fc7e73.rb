  proc do
    begin
      raise StandardError
      redo
    rescue StandardError
    end
  end.call
