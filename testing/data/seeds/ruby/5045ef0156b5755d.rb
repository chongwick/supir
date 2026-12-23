  o = Object.new
  def o.m; :obj end
  s = +"str"
  def s.m; :str end
  st = Struct.new(:a).new(1)
  def st.m; :strct end
  r = Ractor.new do
    3.times.map do
      v = Ractor.receive
      GC.start
      [v.singleton_methods, v.respond_to?(:m)]
    end
  end
  [o, s, st].each { |x| r.send(x, move: true) }
  r.value.inspect
