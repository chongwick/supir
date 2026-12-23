  o = Object.new
  def o.foo = :from_main
  o.singleton_class.instance_variable_set(:@iv, +'sender')
  k = o.singleton_class

  r = Ractor.new do
    x = Ractor.receive
    [x.class, x.singleton_methods, x.singleton_class.equal?(Ractor.receive)]
  end
  r.send(o, move: true)
  r.send(k)
  r.value.inspect
