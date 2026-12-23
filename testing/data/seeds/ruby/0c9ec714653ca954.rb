  o = Object.new
  def o.foo = :from_main

  port = Ractor::Port.new
  r = Ractor.new(port) do |port|
    x = Ractor.receive
    def x.bar = :from_ractor
    port.send(x, move: true)
  end
  r.send(o, move: true)

  back = port.receive
  def back.baz = :from_main_again
  [back.respond_to?(:foo), back.respond_to?(:bar), back.baz].inspect
