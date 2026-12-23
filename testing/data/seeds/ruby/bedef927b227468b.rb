  taken = 3.times.map do |i|
    port = Ractor::Port.new
    Ractor.new(port, i) { |p, n| p << n; nil }.join
    port
  end
  closed = Ractor::Port.new
  closed.send(:a); closed.send(:b); closed.close
  6.times { GC.start }
  [taken.map(&:receive), [closed.receive, closed.receive]]
