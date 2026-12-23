  HAX = Ractor.shareable_lambda { }

  r = Ractor.new do
    HAX.freeze
    HAX.instance_variable_get(:@foo)
  end

  r.value.inspect
