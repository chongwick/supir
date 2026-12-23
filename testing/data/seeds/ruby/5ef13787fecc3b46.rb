  class MyStr < String; end
  class MyAry < Array; end
  class MyHash < Hash; end
  r = Ractor.new do
    3.times.map { Ractor.receive.class.name }
  end
  [MyStr.new("x"), (MyAry.new << 1), (h=MyHash.new; h[:a]=1; h)].each do |o|
    o.instance_variable_set(:@x, []) # unshareable ivar sends it down the move path
    r.send(o, move: true)
  end
  r.value.inspect
