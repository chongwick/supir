  a = []
  def a.test = :test
  a.is_a?(a.singleton_class)
