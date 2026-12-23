  ObjectSpace.define_finalizer("") do
    Thread.new {}
  end
