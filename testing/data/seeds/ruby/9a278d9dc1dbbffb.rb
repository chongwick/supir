Ractor.new do
  [Class.new, Module.new].each do |mod|
    mod.instance_variable_set(:@iv, 'str')
    raise unless mod.instance_variable_get(:@iv) == 'str'
    raise unless mod.remove_instance_variable(:@iv) == 'str'
  end
  :ok
end.value
