  Ractor.new do
    k = Class.new
    k.class_variable_set(:@@cv, +'not shareable')
    k.class_variable_get(:@@cv)
  end.value
