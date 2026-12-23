  def self_reading(a = a, kw:) = a
  def through_binding(a = binding.local_variable_get(:a), kw:) = a
  [self_reading(kw: 1), through_binding(kw: 1)]
