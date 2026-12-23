  30.times do
    r = Ractor.new do
      v = Ractor.receive
      v.size
      :done
    end
    a = (1..100).to_a
    a.instance_variable_set(:@x, []) # unshareable ivar: moved rather than passed through
    a.freeze
    b = a.dup            # shares a's buffer, making a a shared root
    c = a[10, 80]        # a subseq shares the buffer too
    r.send(a, move: true)
    r.value
    GC.start
    10.times { (1..100).to_a }
    raise "sharer corrupted" unless b == (1..100).to_a && c == (11..90).to_a
  end
  :ok
