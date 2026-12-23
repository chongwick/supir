    spawner = Thread.new do
      Array.new(100) do
        Thread.new {}
      end
    end

    begin
      Thread.list.each { |th|
        th.should.is_a?(Thread)
      }
    end while spawner.alive?

    threads = spawner.value
    threads.each(&:join)
