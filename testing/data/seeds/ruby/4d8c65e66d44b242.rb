  r = Ractor.new do
    while (o = Ractor.receive)
      begin
        GC.compact
      rescue NotImplementedError
        # no-op on platforms without GC.compact (e.g. MMTk)
      end
    end
    :ok
  end
  500.times do
    o = Object.new
    12.times { |i| o.instance_variable_set("@i#{i}", i) }  # overflow to a larger slot
    r.send(o, move: true)
  end
  r.send(nil)
  r.value
