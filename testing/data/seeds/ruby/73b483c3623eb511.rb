  -> do
    1.times do
      begin
        raise
      rescue
        return
      end
    end
  end.call
