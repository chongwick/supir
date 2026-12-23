  def kwargs(value:)
    value
  end

  5.times.map { kwargs(value: 1) }.uniq
