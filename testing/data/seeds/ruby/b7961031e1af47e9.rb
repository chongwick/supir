  1.times do
    begin
      raise
    rescue
      begin
        raise
      rescue
        break
      end
    end
  end
  'ok'
