  Ractor.new do
    Ractor.current.close
  end

  true until Ractor.count == 1
  :ok
