  def kwargs(value:)
    value
  end

  5.times.map { kwargs() rescue :ok }.uniq
