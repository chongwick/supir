  Warning[:experimental] = false
  2.times.map do
    Ractor.new do
      200.times do
        f = Fiber.new { Fiber.yield; 1 }
        f.resume
        sleep(0.0003)   # block -> M:N native-thread migration
        f.resume rescue nil
      end
      :ok
    end
  end.each(&:value)
  :ok
