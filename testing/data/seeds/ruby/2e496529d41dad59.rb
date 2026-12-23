  def default_expression(value: 3)
    value
  end

  5.times.map { default_expression }.uniq
