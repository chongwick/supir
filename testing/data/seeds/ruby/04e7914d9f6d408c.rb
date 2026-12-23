  Ractor.new do
    k = Class.new { def m; end }
    k.send(:private, :m)
    k.private_method_defined?(:m).to_s
  end.value
