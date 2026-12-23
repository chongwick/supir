  30.times do
    r = Ractor.new do
      v = Ractor.receive
      v.bytesize
      :done
    end
    f = "x" * 4096
    f.instance_variable_set(:@x, []) # unshareable ivar: moved rather than passed through
    f.freeze
    g = f.dup            # shares f's buffer, making f a shared root
    h = f[10, 3000]      # a long substring shares the buffer too
    r.send(f, move: true)
    r.value
    GC.start
    10.times { "z" * 4096 }
    raise "sharer corrupted" unless g == "x" * 4096 && h == "x" * 3000
  end
  :ok
