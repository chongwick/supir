  a = []
  def a.test = :test
  a.instance_of?(Array) && a.is_a?(Array)
