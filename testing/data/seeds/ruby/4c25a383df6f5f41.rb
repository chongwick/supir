  a = []
  def a.test = :test
  a.instance_of?(a.singleton_class)
