  shared = Ractor.new{}

  r = Ractor.new shared do |shared|
    shared.instance_variable_get(:@iv)
  end

  r.value.inspect
