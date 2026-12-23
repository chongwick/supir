  proc{
    begin
      raise
      break
    rescue
      :ok
    end
  }.call
