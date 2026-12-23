  8.times.map do
    Ractor.new do
      10.times do
        4.times { ObjectSpace.define_finalizer(Object.new, proc { sleep 0.0005 }) }
        GC.start
        sleep 0.0001
      end
    end
  end.each(&:join)
  :ok
